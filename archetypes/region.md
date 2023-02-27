+++
archetype = "region"
title = "{{ replace .Name "-" " " | title }}"
weight = 10
+++

## S3 Standard - First GB price

{{< graphs/bar-nom-quant 100 "s3FirstGbPerRegion.csv" "Region Code" "Region Code" "PricePerUnit" "Price per unit" y >}}

## T3.micro - OD cost

{{< graphs/bar-nom-quant 200 "t3microOdHourPerRegion.csv" "Region Code" "Region Code" "PricePerUnit" "Price per unit" y >}}

## Services per region

{{< graphs/bar-nom-quant 300 "number_of_services_per_region.csv" "regioncode" "Region Code" "count" "# of services" -y >}}

## Sustainability
TBD