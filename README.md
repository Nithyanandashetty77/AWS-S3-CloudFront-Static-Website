# AWS-S3-CloudFront-Static-Website
Static Website Hosting using AWS S3 and CloudFront with secure Origin Access Control (OAC).

# AWS S3 + CloudFront Static Website Hosting

## Project Overview

This project demonstrates how to host a static website using Amazon S3 and distribute website content globally using Amazon CloudFront.

## AWS Services Used

- Amazon S3
- Amazon CloudFront
- Origin Access Control (OAC)
- AWS IAM
- GitHub

## Architecture

User → CloudFront → Origin Access Control (OAC) → Private S3 Bucket

## Implementation Steps

1. Created an Amazon S3 bucket.
2. Uploaded HTML, CSS and JavaScript website files.
3. Created an Amazon CloudFront distribution.
4. Configured Origin Access Control (OAC).
5. Updated the S3 bucket policy to allow CloudFront access.
6. Configured HTTPS redirection.
7. Set index.html as the default root object.
8. Tested the website using the CloudFront distribution domain.
9. Created CloudFront invalidation to refresh updated website content.

## Project Features

- Static website hosting
- Private S3 bucket
- Secure CloudFront access using OAC
- HTTPS content delivery
- Global content distribution
- Website caching

## Screenshots

Project implementation screenshots are available in the screenshots folder.

## Learning Outcomes

- Understanding Amazon S3 object storage.
- Understanding CloudFront CDN.
- Configuring secure access using OAC.
- Managing S3 bucket policies.
- Hosting and delivering static website content.

## Author

Cloud Computing Learner
