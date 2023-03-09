+++
title = "Investigating services - March 2023"
weight = 20
+++

Services are many. And this analysis will not match exalty what you see in the AWS console. Some services of AWS are free, so not in the pricing. Others are a subpart of a service, yet shown as a individual service, like VPC, LB and other services under EC2.

How many services are there on AWS? As of today (2023-03-09) 238.
![238 services listed in AWS website](aws_products_number.png)

From the data we get 

{{< graphs/table-rollup 100 "http://data.frankcontrepois.com/FinOpsGuyAwsPricingData/services_all.csv" "{count: d => op.count()}" >}}