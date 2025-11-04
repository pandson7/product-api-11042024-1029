const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, ScanCommand, GetCommand, PutCommand } = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const docClient = DynamoDBDocumentClient.from(client);

const TABLE_NAME = process.env.TABLE_NAME;

// Sample data to populate on first run
const sampleProducts = [
  {
    productId: 'prod-001',
    name: 'iPhone 15 Pro',
    category: 'Electronics',
    brand: 'Apple',
    description: 'Latest iPhone with advanced camera system',
    price: 999.99,
    specifications: {
      storage: '256GB',
      color: 'Natural Titanium',
      display: '6.1-inch Super Retina XDR',
      camera: '48MP Main camera'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-002',
    name: 'MacBook Air M3',
    category: 'Electronics',
    brand: 'Apple',
    description: 'Lightweight laptop with M3 chip',
    price: 1299.99,
    specifications: {
      processor: 'Apple M3',
      memory: '16GB',
      storage: '512GB SSD',
      display: '13.6-inch Liquid Retina'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-003',
    name: 'Classic Cotton T-Shirt',
    category: 'Clothing',
    brand: 'BasicWear',
    description: 'Comfortable cotton t-shirt for everyday wear',
    price: 24.99,
    specifications: {
      material: '100% Cotton',
      sizes: ['S', 'M', 'L', 'XL'],
      colors: ['White', 'Black', 'Navy', 'Gray'],
      care: 'Machine washable'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-004',
    name: 'Running Shoes Pro',
    category: 'Clothing',
    brand: 'SportMax',
    description: 'Professional running shoes with advanced cushioning',
    price: 149.99,
    specifications: {
      type: 'Running',
      cushioning: 'Air Max technology',
      sizes: ['7', '8', '9', '10', '11', '12'],
      weight: '280g',
      material: 'Mesh upper with rubber sole'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-005',
    name: 'Modern Office Chair',
    category: 'Home & Garden',
    brand: 'ComfortPlus',
    description: 'Ergonomic office chair with lumbar support',
    price: 299.99,
    specifications: {
      material: 'Mesh back with fabric seat',
      adjustable: 'Height, armrests, lumbar support',
      weight_capacity: '300 lbs',
      warranty: '5 years',
      assembly: 'Required'
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    productId: 'prod-006',
    name: 'JavaScript: The Complete Guide',
    category: 'Books',
    brand: 'TechBooks',
    description: 'Comprehensive guide to modern JavaScript development',
    price: 49.99,
    specifications: {
      pages: 850,
      format: 'Paperback',
      language: 'English',
      edition: '3rd Edition',
      isbn: '978-1234567890',
      topics: ['ES6+', 'Node.js', 'React', 'TypeScript']
    },
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

// Initialize sample data if table is empty
async function initializeSampleData() {
  try {
    const scanResult = await docClient.send(new ScanCommand({
      TableName: TABLE_NAME,
      Limit: 1
    }));
    
    if (scanResult.Items && scanResult.Items.length === 0) {
      console.log('Table is empty, inserting sample data...');
      
      for (const product of sampleProducts) {
        await docClient.send(new PutCommand({
          TableName: TABLE_NAME,
          Item: product
        }));
      }
      
      console.log('Sample data inserted successfully');
    }
  } catch (error) {
    console.error('Error initializing sample data:', error);
  }
}

exports.handler = async (event) => {
  console.log('Event:', JSON.stringify(event, null, 2));
  
  try {
    // Initialize sample data on first run
    await initializeSampleData();
    
    const httpMethod = event.httpMethod;
    const path = event.path;
    const pathParameters = event.pathParameters;
    
    let response;
    
    if (httpMethod === 'GET' && path === '/products') {
      // Get all products
      const result = await docClient.send(new ScanCommand({
        TableName: TABLE_NAME
      }));
      
      response = {
        statusCode: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type, X-Amz-Date, Authorization, X-Api-Key'
        },
        body: JSON.stringify({
          products: result.Items || [],
          count: result.Items ? result.Items.length : 0
        })
      };
      
    } else if (httpMethod === 'GET' && pathParameters && pathParameters.id) {
      // Get specific product by ID
      const productId = pathParameters.id;
      
      const result = await docClient.send(new GetCommand({
        TableName: TABLE_NAME,
        Key: { productId }
      }));
      
      if (result.Item) {
        response = {
          statusCode: 200,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type, X-Amz-Date, Authorization, X-Api-Key'
          },
          body: JSON.stringify(result.Item)
        };
      } else {
        response = {
          statusCode: 404,
          headers: {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
          },
          body: JSON.stringify({
            error: 'Product not found',
            message: `Product with ID '${productId}' does not exist`
          })
        };
      }
      
    } else {
      // Method not allowed
      response = {
        statusCode: 405,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        },
        body: JSON.stringify({
          error: 'Method not allowed',
          message: `${httpMethod} ${path} is not supported`
        })
      };
    }
    
    return response;
    
  } catch (error) {
    console.error('Error:', error);
    
    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify({
        error: 'Internal server error',
        message: error.message
      })
    };
  }
};
