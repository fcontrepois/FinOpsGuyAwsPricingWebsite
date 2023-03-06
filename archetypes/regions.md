+++
archetype = "region"
title = "{{ replace .Name "-" " " | title }}"
weight = 10
+++

**WARNING**: AWS pricing is inconsistent across services. For example, in Feb 2023, S3 pricing is incomplete for South Africa. 

## S3 Standard - First GB price

{{< graphs/bar-nom-quant 100 "s3FirstGbPerRegion.csv" "Region Code" "Region Code" "PricePerUnit" "Price per unit" y >}}

### TOP5 (cheaper) regions
{{< graphs/topx_table 1 "http://data.frankcontrepois.com/FinOpsGuyAwsPricingData/s3FirstGbPerRegion.csv" "PricePerUnit" 5 >}}

### Bottom5 (costlier) regions

{{< graphs/bottomx_table 2 "http://data.frankcontrepois.com/FinOpsGuyAwsPricingData/s3FirstGbPerRegion.csv" "PricePerUnit" 5 >}}


## T3.micro - OD cost

{{< graphs/bar-nom-quant 200 "t3microOdHourPerRegion.csv" "Region Code" "Region Code" "PricePerUnit" "Price per unit" y >}}

## Number of services per region

{{< graphs/bar-nom-quant 300 "number_of_services_per_region.csv" "regioncode" "Region Code" "count" "# of services" -y >}}

## Service to region mapping

{{< graphs/table-nom-nom 311 "region_to_service.csv" "regioncode" "Region" "service" "Service" >}}

## Sustainability
TBD

{{% children sort="weight" %}}