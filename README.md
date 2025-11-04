# Product API

A serverless REST API for accessing product specifications stored in DynamoDB with flexible JSON schema support.

## Architecture

- **API Gateway**: REST API endpoints with CORS support
- **Lambda Function**: Node.js 20.x runtime handling business logic
- **DynamoDB**: NoSQL database with flexible schema for product data
- **CDK**: Infrastructure as Code for deployment

## API Endpoints

### Base URL
```
https://mxtyr64ly2.execute-api.us-east-1.amazonaws.com/prod/
```

### GET /products
Returns all products in the database.

**Response:**
```json
{
  "products": [
    {
      "productId": "prod-001",
      "name": "iPhone 15 Pro",
      "category": "Electronics",
      "brand": "Apple",
      "description": "Latest iPhone with advanced camera system",
      "price": 999.99,
      "specifications": {
        "storage": "256GB",
        "color": "Natural Titanium",
        "display": "6.1-inch Super Retina XDR",
        "camera": "48MP Main camera"
      },
      "createdAt": "2025-11-04T15:36:56.992Z",
      "updatedAt": "2025-11-04T15:36:56.995Z"
    }
  ],
  "count": 6
}
```

### GET /products/{id}
Returns a specific product by ID.

**Parameters:**
- `id` (path): Product ID

**Response (200 OK):**
```json
{
  "productId": "prod-001",
  "name": "iPhone 15 Pro",
  "category": "Electronics",
  "brand": "Apple",
  "description": "Latest iPhone with advanced camera system",
  "price": 999.99,
  "specifications": {
    "storage": "256GB",
    "color": "Natural Titanium",
    "display": "6.1-inch Super Retina XDR",
    "camera": "48MP Main camera"
  },
  "createdAt": "2025-11-04T15:36:56.992Z",
  "updatedAt": "2025-11-04T15:36:56.995Z"
}
```

**Response (404 Not Found):**
```json
{
  "error": "Product not found",
  "message": "Product with ID 'invalid-id' does not exist"
}
```

## Sample Data

The API includes 6 sample products across different categories:

1. **Electronics**: iPhone 15 Pro, MacBook Air M3
2. **Clothing**: Classic Cotton T-Shirt, Running Shoes Pro
3. **Home & Garden**: Modern Office Chair
4. **Books**: JavaScript: The Complete Guide

## Testing the API

### Using curl

```bash
# Get all products
curl -X GET "https://mxtyr64ly2.execute-api.us-east-1.amazonaws.com/prod/products"

# Get specific product
curl -X GET "https://mxtyr64ly2.execute-api.us-east-1.amazonaws.com/prod/products/prod-001"

# Test error handling
curl -X GET "https://mxtyr64ly2.execute-api.us-east-1.amazonaws.com/prod/products/invalid-id"
```

## Deployment

### Prerequisites
- AWS CLI configured
- Node.js 18+ installed
- CDK CLI installed (`npm install -g aws-cdk`)

### Deploy
```bash
# Install dependencies
npm install

# Build TypeScript
npm run build

# Deploy to AWS
npx cdk deploy --require-approval never
```

### Clean up
```bash
npx cdk destroy
```

## Project Structure

```
├── bin/
│   └── product-api.ts          # CDK app entry point
├── lib/
│   └── product-api-stack.ts    # CDK stack definition
├── src/
│   ├── index.js                # Lambda function handler
│   └── package.json            # Lambda dependencies
├── specs/                      # Project specifications
├── package.json                # CDK dependencies
├── tsconfig.json               # TypeScript configuration
└── cdk.json                    # CDK configuration
```

## Features

- ✅ Flexible JSON schema for product specifications
- ✅ RESTful API with proper HTTP status codes
- ✅ CORS support for browser clients
- ✅ Error handling and validation
- ✅ Sample data auto-population
- ✅ DynamoDB auto-scaling
- ✅ Serverless architecture
- ✅ Infrastructure as Code with CDK

## AWS Resources Created

- DynamoDB Table: `ProductsTable-11042024-1029`
- Lambda Function: `ProductHandler-11042024-1029`
- API Gateway: `Product API-11042024-1029`
- IAM Roles and Policies for service integration
- Auto-scaling configuration for DynamoDB
