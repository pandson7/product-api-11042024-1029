# Product API Solution Cost Analysis Estimate Report

## Service Overview

Product API Solution is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- Standard ON DEMAND pricing model for all services
- No caching enabled on API Gateway
- Lambda functions use 128MB memory allocation
- DynamoDB uses on-demand billing mode
- Average API response size of 2KB
- No data transfer costs between services in same region
- CloudWatch logs retention for 30 days

## Limitations and Exclusions

- Data transfer costs between regions
- Custom domain name costs for API Gateway
- Development and maintenance costs
- Monitoring and alerting setup costs
- CDK deployment costs
- SSL certificate costs

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|------------|
| Amazon API Gateway | Rest Api Requests | million requests (first 333 million) | $3.50 | No free tier for API Gateway REST API |
| Amazon API Gateway | Rest Api Requests Tier2 | million requests (next 667 million) | $2.80 | No free tier for API Gateway REST API |
| Amazon API Gateway | Http Api Requests | million requests (first 300 million) | $1.00 | No free tier for API Gateway REST API |
| AWS Lambda | Requests | 1,000,000 requests | $0.20 | First 1M requests/month and 400,000 GB-seconds/month free |
| AWS Lambda | Compute Time | GB-second | $0.0000166667 | First 1M requests/month and 400,000 GB-seconds/month free |
| Amazon DynamoDB | Read Request Units | million RRUs | $0.125 | First 25 GB storage/month free |
| Amazon DynamoDB | Write Request Units | million WRUs | $0.625 | First 25 GB storage/month free |
| Amazon DynamoDB | Storage | GB-month (beyond 25GB free) | $0.25 | First 25 GB storage/month free |
| Amazon CloudWatch | Log Ingestion | GB ingested | $0.50 | 5GB log ingestion and 10 custom metrics free |
| Amazon CloudWatch | Log Storage | GB-month | $0.03 | 5GB log ingestion and 10 custom metrics free |
| Amazon CloudWatch | Custom Metrics | metric per month | $0.30 | 5GB log ingestion and 10 custom metrics free |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| Amazon API Gateway | REST API with varying request volumes (Low Usage: 1 million requests/month, Medium Usage: 10 million requests/month, High Usage: 100 million requests/month) | Low: $3.50/1M × 1M = $3.50 | Medium: $3.50/1M × 10M = $35.00 | High: $3.50/1M × 100M = $350.00 | N/A |
| AWS Lambda | Node.js runtime with 128MB memory, average 200ms execution time (Low Usage: 1M requests × 0.128GB × 0.2s = 25,600 GB-seconds, Medium Usage: 10M requests × 0.128GB × 0.2s = 256,000 GB-seconds, High Usage: 100M requests × 0.128GB × 0.2s = 2,560,000 GB-seconds) | Low: Free tier covers usage | Medium: $0.20/1M × 9M + $0.0000166667 × 256K = $4.17 | High: $0.20/1M × 99M + $0.0000166667 × 2.56M = $41.67 | N/A |
| Amazon DynamoDB | On-demand billing with read/write operations (Low Usage: 1M reads, 200K writes, 1GB storage, Medium Usage: 10M reads, 2M writes, 5GB storage, High Usage: 100M reads, 20M writes, 25GB storage) | Low: $0.125/1M × 1M + $0.625/1M × 0.2M = $1.25 | Medium: $0.125/1M × 10M + $0.625/1M × 2M = $12.50 | High: $0.125/1M × 100M + $0.625/1M × 20M = $125.00 | N/A |
| Amazon CloudWatch | Logs storage and basic monitoring (Low Usage: 2GB logs/month, 5 custom metrics, Medium Usage: 10GB logs/month, 10 custom metrics, High Usage: 50GB logs/month, 20 custom metrics) | Low: Free tier covers most usage | Medium: $0.50 × 5GB + $0.30 × 5 metrics = $10.00 | High: $0.50 × 45GB + $0.30 × 15 metrics = $50.00 | N/A |

### Free Tier

Free tier information by service:
- **Amazon API Gateway**: No free tier for API Gateway REST API
- **AWS Lambda**: First 1M requests/month and 400,000 GB-seconds/month free
- **Amazon DynamoDB**: First 25 GB storage/month free
- **Amazon CloudWatch**: 5GB log ingestion and 10 custom metrics free

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| Amazon API Gateway | Varies | Varies | Varies |
| AWS Lambda | Varies | Varies | Varies |
| Amazon DynamoDB | Varies | Varies | Varies |
| Amazon CloudWatch | Varies | Varies | Varies |

### Key Cost Factors

- **Amazon API Gateway**: REST API with varying request volumes
- **AWS Lambda**: Node.js runtime with 128MB memory, average 200ms execution time
- **Amazon DynamoDB**: On-demand billing with read/write operations
- **Amazon CloudWatch**: Logs storage and basic monitoring

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Insufficient data to generate cost projections. See Custom Analysis Data section for available cost information.

## Detailed Cost Analysis

### Pricing Model

ON DEMAND


### Exclusions

- Data transfer costs between regions
- Custom domain name costs for API Gateway
- Development and maintenance costs
- Monitoring and alerting setup costs
- CDK deployment costs
- SSL certificate costs

### Recommendations

#### Immediate Actions

- Consider using API Gateway HTTP API instead of REST API for 65% cost savings on API calls
- Optimize Lambda memory allocation based on actual usage patterns
- Implement API Gateway caching for frequently accessed product data
- Use DynamoDB Global Secondary Indexes efficiently for query patterns
#### Best Practices

- Monitor CloudWatch metrics to identify optimization opportunities
- Implement proper error handling to avoid unnecessary Lambda invocations
- Use DynamoDB batch operations when possible to reduce request units
- Consider Reserved Capacity for DynamoDB if usage patterns are predictable
- Implement proper logging levels to control CloudWatch costs



## Cost Optimization Recommendations

### Immediate Actions

- Consider using API Gateway HTTP API instead of REST API for 65% cost savings on API calls
- Optimize Lambda memory allocation based on actual usage patterns
- Implement API Gateway caching for frequently accessed product data

### Best Practices

- Monitor CloudWatch metrics to identify optimization opportunities
- Implement proper error handling to avoid unnecessary Lambda invocations
- Use DynamoDB batch operations when possible to reduce request units

## Conclusion

By following the recommendations in this report, you can optimize your Product API Solution costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
