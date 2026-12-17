# Hosting EverWise on AWS

The site runs on **Amazon S3 + CloudFront** (fast, HTTPS, low cost: usually a
few dollars a month). Newsletter and contact forms go to a small **Lambda** that
saves entries in **DynamoDB** and emails contact messages to you with **SES**.

Everything is defined in one CloudFormation template: `aws/everwise-stack.yml`.

## One-time setup (about 30 minutes)

1. **Domain in Route 53.** In the AWS console, open Route 53 > Hosted zones and
   create a zone for `everwisebooks.com` (or transfer the domain). If the domain
   is registered elsewhere, point its name servers to the four NS records Route
   53 shows you. Copy the **Hosted zone ID**.
2. **Verify email in SES** (region us-east-1): verify the domain
   `everwisebooks.com` (recommended) or at least the address you want messages
   sent to. New SES accounts are in "sandbox" mode, which is fine for sending
   to your own verified address.
3. **Create the stack** (region **us-east-1**):

   ```bash
   aws cloudformation deploy \
     --region us-east-1 \
     --stack-name everwise-site \
     --template-file aws/everwise-stack.yml \
     --capabilities CAPABILITY_IAM \
     --parameter-overrides HostedZoneId=ZXXXXXXXXXXXX NotifyEmail=you@example.com
   ```

   The certificate validates automatically through Route 53; the first deploy
   takes 10–30 minutes.
4. **Read the outputs:**

   ```bash
   aws cloudformation describe-stacks --region us-east-1 --stack-name everwise-site --query "Stacks[0].Outputs"
   ```

   Note `BucketName`, `DistributionId` and `FormsEndpoint`.

## Deploying the site

From your computer (AWS CLI installed and logged in):

```bash
export S3_BUCKET=<BucketName> CLOUDFRONT_DISTRIBUTION_ID=<DistributionId> GATSBY_FORMS_ENDPOINT=<FormsEndpoint>
npm run deploy
```

Or automatically from GitHub on every push to `main` with
`.github/workflows/deploy.yml`. Create an IAM role that trusts GitHub's OIDC
provider (`token.actions.githubusercontent.com`) for your repository, allowing
`s3:ListBucket`, `s3:PutObject`, `s3:DeleteObject` on the bucket and
`cloudfront:CreateInvalidation` on the distribution. Then add:

- Secret `AWS_ROLE_ARN`
- Variables `S3_BUCKET`, `CLOUDFRONT_DISTRIBUTION_ID`, `GATSBY_FORMS_ENDPOINT`

## Getting your newsletter list

Subscribers are stored in the DynamoDB table (`SubmissionsTableName` output)
with `pk = SUBSCRIBER`. Export them from the DynamoDB console ("Explore items" >
query `pk = SUBSCRIBER` > Download CSV) and import into your email tool
(Mailchimp, ConvertKit, MailerLite, or Amazon SES itself).

If you'd rather send signups straight to an email service, point
`GATSBY_FORMS_ENDPOINT` at any endpoint that accepts the JSON body
`{ "type": "newsletter", "email": "...", "name": "...", "source": "..." }`.
