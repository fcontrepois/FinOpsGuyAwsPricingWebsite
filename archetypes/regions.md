+++
archetype = "regions"
title = "{{ replace .Name "-" " " | title }}"
weight = 10
+++

**WARNING**: AWS pricing is inconsistent across services. For example, in Feb 2023, S3 pricing is incomplete for South Africa and some services price list include the China region while most do not.

# Investigation about regions

Regions are important for AWS pricing as each region has a price list; the same product in different regions can (and often does) have a different price.

## Finding some ways to compare prices per region
S3 Standard is, with EC2, one of the oldest (mature) services of AWS. One Gigabyte of S3 storage in any region is the same, so if the price is different between regions it is due to region's specific factors, this is probably a mix of real-estate prices, energy costs, and probably taxes.

Now that we agree (hopefully) on the first GB of S3 Standard as the unit, let's see how much it costs for each region.

{{< graphs/bar-nom-quant 100 "s3FirstGbPerRegion.csv" "Region Code" "Region Code" "PricePerUnit" "Price per first S3 GB" y >}}

I find interesting that regions seems to be in buckets of prices with various regions having the same price. Let's see if this grouping applies to t3.micro, one of the simplest instance type, available everywhere. 

{{< graphs/bar-nom-quant 200 "t3microOdHourPerRegion.csv" "Region Code" "Region Code" "PricePerUnit" "OD price of t3.micro" y >}}

I am surprise by [GovCloud East 1 (and 2)](http://aws.frankcontrepois.com.s3-website-us-east-1.amazonaws.com/regions/us-gov-east-1/). It is one of the costliest for storage, but kind of average price for t3.micro. This is maybe because in [GovCloud](http://aws.frankcontrepois.com.s3-website-us-east-1.amazonaws.com/regions/us-gov-east-1/) the information is more protected and so costs more, while running a VM does not have such overhead.

## Not all regions are created equal (in term of services)

The other important topic about regions is that not every region has every service, some regions have more services than other.

{{< graphs/bar-nom-quant 300 "number_of_services_per_region.csv" "regioncode" "Region Code" "count" "# of services" -y >}}

{{< graphs/table-nom-nom 311 "region_to_service.csv" "regioncode" "Region" "service" "Service" >}}

First of all there is at least one mistake; LAX is not a real AWS region yet it is returned as one in the pricing documentation.

## Regions with all the services
None.

My assumption that us-east-1 has everything is wrong. Based on the pricing data, us-east-1 does not have:
- Device Farm
- Ground Station
- IoT 1-click
- Honeycode

## Services available in all regions
- Certificate Manager
- CloudFormation
- CloudTrail
- CodeDeploy
- Config
- Database Migration service...strange
- Events
- Lambda. It feels like AWS is using old EC2 hardware for Lambda
- SQS
- Secret Manager
- System Manager
- X-ray (!!!)
- API Gateway
- CloudWatch
- DynamoDB
- EC2
  - Data Transfer (obvious)
  - ELB
  - VPC
- Elastic Container Registry - ECR
- ECF, what is that?
- EFS
- ES (Elastic Search I guess)
- ElastiCache
- Kinesis
- RDS 
- RedShift
- S3, including Glacier Deep Archive
- SNS
- SWF
- States
- Elastic Map Reduce (that's a surprise)
- KMS


## Sustainability
The third important element is how green is a datacentre? Unfortunatly the data is not easily available, but I will search and see how to include being green as part of this page. 

## If you want to deep dive on a specific region click below

{{% children sort="weight" %}}
