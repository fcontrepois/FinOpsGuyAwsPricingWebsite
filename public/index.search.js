var relearn_search_index = [
  {
    "content": "Welcome Hello and welcome to, yet another, companion Frank Contrepois.\nThe blog to keep all the content connected together. The zettelkasten where I collect my ideas. AWS pricing data where I play with AWS pricing data. aws.frankcontrepois.com documents my exploration of the AWS pricing. The plan is to write investigating articles, starting from a simple question and going deep into the details. I will use graphs to find the unexpected.\nTopics To keep things under some semblance of order, I will investigate three aspects of AWS pricing and their combination:\nRegions Services Instances The first article will be on Regions, starting from the well-known and going down into surprises and unknown.\nEvergreen data, static discoveries While the blog articles will probably (it is not implemented yet as of 2023-03-05) be static, the pages relative to each region, service or instance will stay evergreen by an automated system of download, elaboration and publication of AWS pricing data.\nArticles discuss a situation at a specific date and are static, while the Regions pages (and in the future services and instances) will be evergreen.\n",
    "description": "",
    "tags": null,
    "title": "Home page",
    "uri": "/index.html"
  },
  {
    "content": "Articles Investigating regions - March 2023 Investigating services - March 2023 ",
    "description": "",
    "tags": null,
    "title": "Articles",
    "uri": "/articles/index.html"
  },
  {
    "content": " Warning! AWS pricing is inconsistent across services. For example, in Feb 2023, S3 pricing is incomplete for South Africa and some services price list include the China region while most do not.\nData valid on the 4 March 2023\nIntro Regions are important for AWS pricing as each region has a price list; the same product in different regions can (and often does) have a different price.\nFinding some ways to compare prices per region S3 is, with EC2, one of the oldest (mature) services of AWS. One Gigabyte of S3 storage is delivered in the say way in any region. I assume that differences in price between regions are due to the regions’ specific factors, for example real-estate prices, energy costs, and probably taxes.\nNow that I think I found a good the unit of measure, let’s see how much the price changes per region.\nTip You can access monthly updated data and graphs on regions by going to the Regions page. From there, at the bottom of the page, you can deep dive into each region.\nIt seems that multiple regions have exacly the same price, as if there were buckets of regions. Let’s see if this grouping is the same when using the price of one hour of t3.micro (one of the simplest instance type, available everywhere).\nNo! The prices are distributed differently.\nI am surprise by GovCloud East 1 (and 2). It is one of the costliest region for storage, but kind of average for t3.micro; maybe because in GovCloud the data needs higher levels of admin and protection over what is normally available in the commercial cloud, while running a VM does not have such overhead.\nNot all regions are created equal (in term of services) The other important topic about regions is that not every region has every service, some regions have more services than other.\nOups There is a mistake in the AWS pricing files: LAX is not an AWS region, yet it is returned as one.\nAre there regions with all the services? None, us-east-1 does not have it all!\nMy assumption that us-east-1 has everything is proven wrong. Based on the pricing data, us-east-1 does not have:\nDevice Farm Ground Station IoT 1-click Honeycode Services available in all regions Certificate Manager CloudFormation CloudTrail CodeDeploy Config Database Migration service…strange Events Lambda. It feels like AWS is using old EC2 hardware for Lambda SQS Secret Manager System Manager X-ray (!!!) API Gateway CloudWatch DynamoDB EC2 Data Transfer (obvious) ELB VPC Elastic Container Registry - ECR ECF, what is that? EFS ES (Elastic Search I guess) ElastiCache Kinesis RDS RedShift S3, including Glacier Deep Archive SNS SWF States Elastic Map Reduce (that’s a surprise) KMS Sustainability The third important element is how green is a datacentre? Unfortunatly the data is not easily available, but I will search and see how to include being green as part of this page.\n",
    "description": "",
    "tags": null,
    "title": "Investigating regions - March 2023",
    "uri": "/articles/2023-03-03-regions/index.html"
  },
  {
    "content": "Intro Services are many. And this analysis will not match exalty what you see in the AWS console. Some services of AWS are free, so not in the pricing. Others are a subpart of a service, yet shown as a individual service, like VPC, LB and other services under EC2.\nHow many services are they? And does the data and website are a match?\nAs of today (2023-03-09) the AWS website lists 238 services. note! On the 2023-03-18 the AWS website lists 237 services, one less (?!) than 9 days ago.\nAt the same time, the list of services listed in the pricing data shows 202 services. 36 services are missing from the pricing data. It seems that some services ‘in preview’ do not have a pricing file. Services that are really a grouping of tools, like mainframe migration and Well Architected tool, also miss pricing.\nWhich service run in which region? Oups There is a mistake in the AWS pricing files: LAX is not an AWS region, yet it is returned as one.\nThere is a lot of white in the graph, more than I expected. Many services are available only in one region! How can that be possible, I expect AWS to have disaster recovery for each service, even the one running in a single region. My guess (another one) is that if, for example, CostExplorer starts to fail in us-east-1, it would automatically replicate in another region, and maybe the price list would be updated too.\n",
    "description": "",
    "tags": null,
    "title": "Investigating services - March 2023",
    "uri": "/articles/2023-03-08-services/index.html"
  },
  {
    "content": "",
    "description": "",
    "tags": null,
    "title": "Categories",
    "uri": "/categories/index.html"
  },
  {
    "content": "",
    "description": "",
    "tags": null,
    "title": "Tags",
    "uri": "/tags/index.html"
  }
]
