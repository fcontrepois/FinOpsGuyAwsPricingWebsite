+++
archetype = "region"
title = "{{ replace .Name "-" " " | title }}"
weight = 10
+++

**WARNING**: AWS pricing is inconsistent across services. For example, in Feb 2023, S3 pricing is incomplete for South Africa. 

# Regions and price

## S3 Standard - First GB price

{{< graphs/vegalight 101 >}}
{
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "https://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/s3FirstGbPerRegion.csv"},
  "mark": {"type": "bar","tooltip": true},
  "encoding": {
    "x": {"field": "Region Code", "type": "nominal", "sort": "y", "title": "Region Code"},
    "y": {"field": "PricePerUnit", "type": "quantitative", "title": "Price per unit"}
  }
}
{{< /graphs/vegalight >}}

### TOP5 (cheaper) regions
<div id="aq_tb_100" style="font-size: 14px;"></div>

{{< graphs/arquero 100 "https://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/s3FirstGbPerRegion.csv" >}}
tb=tb.orderby("PricePerUnit");
document.getElementById("aq_tb_100").innerHTML = tb.toHTML((
  {
    limit: 5,
    style: {
      th: "font-weight: bold;",
      table: "width:1px; white-space: nowrap; align: center; margin-left: auto; margin-right: auto;"
    }
  }
));
{{< /graphs/arquero >}}

### Bottom5 (costlier) regions

<div id="aq_tb_200" style="font-size: 14px;"></div>
{{< graphs/arquero 200 "https://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/s3FirstGbPerRegion.csv" >}}
tb=tb.orderby(aq.desc("PricePerUnit"));
document.getElementById("aq_tb_200").innerHTML = tb.toHTML((
  {
    limit: 5,
    style: {
      th: "font-weight: bold;",
      table: "width:1px; white-space: nowrap; align: center; margin-left: auto; margin-right: auto;"
    }
  }
));
{{< /graphs/arquero >}}


## T3.micro - OD cost

{{< graphs/vegalight 201 >}}
{
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "https://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/t3microOdHourPerRegion.csv"},
  "mark": {"type": "bar","tooltip": true},
  "encoding": {
    "x": {"field": "Region Code", "type": "nominal", "sort": "y", "title": "Region Code"},
    "y": {"field": "PricePerUnit", "type": "quantitative", "title": "Price per unit"}
  }
}
{{< /graphs/vegalight >}}

## Number of services per region

{{< graphs/vegalight 301 >}}
{
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "https://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/number_of_services_per_region.csv"},
  "mark": {"type": "bar","tooltip": true},
  "encoding": {
    "x": {"field": "regioncode", "type": "nominal", "sort": "-y", "title": "Region Code"},
    "y": {"field": "count", "type": "quantitative", "title": "# of services"}
  }
}
{{< /graphs/vegalight >}}

# Region and Service
## Service to region mapping

{{< graphs/vegalight 401 >}}
{
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "https://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/region_to_service.csv"},
  "mark": {"type": "rect","tooltip": true},
  "encoding": {
    "x": {"field": "regioncode", "type": "nominal", "sort": "", "title": "Region", "axis": {"orient": "top"}},
    "y": {"field": "service", "type": "nominal", "title": "Service"}
  }
}
{{< /graphs/vegalight >}}

# Region and Instances

{{< graphs/vegalight 501 >}}
{
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "https://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/ec2_generation_to_regions.csv"},
  "mark": {"type": "rect","tooltip": true},
  "encoding": {
    "x": {"field": "Region Code", "type": "nominal", "sort": "", "title": "Region", "axis": {"orient": "top"}},
    "y": {"field": "generation", "type": "nominal", "title": "Generation"}
  }
}
{{< /graphs/vegalight >}}

## Sustainability
TBD

{{% children sort="weight" %}}
