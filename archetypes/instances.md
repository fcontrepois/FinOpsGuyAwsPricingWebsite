+++
archetype = "instances"
title = "{{ replace .Name "-" " " | title }}"
weight = 30
+++

This page is a summary of all instances.

# Linux and that's it
## Price per vCPU

{{< graphs/vegalight 100 >}}
{
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "http://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/ec2_gen_lnx_na_yearlyprices.csv"},
  "mark": {"type": "bar","tooltip": true},
  "encoding": {
    "x": {"field": "Region Code", "type": "nominal", "title": "Region", "sort": "-y"},
    "y": {"field": "pricePervCPU", "type": "quantitative", "title": "Yearly price per vCPU"},
    "color": {"field": "generation", "type": "nominal", "sort": "pricePervCPU"}
  },
  "transform":[
    {
        "filter": "datum.pricePervCPU != 0"
    },
  ]
}
{{< /graphs/vegalight >}}

{{< graphs/vegalight 200 >}}
{
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "http://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/ec2_gen_lnx_na_yearlyprices.csv"},
  "mark": {"type": "point","tooltip": true},
  "encoding": {
    "x": {"field": "generation", "type": "nominal", "title": "Gen", "sort": "y"},
    "y": {"field": "pricePervCPU", "type": "quantitative", "title": "Yearly price per vCPU"},
    "color": {"field": "Region Code", "type": "nominal"},
    "shape": {"field": "Region Code", "type": "nominal"}
  },
  "transform":[
    {
        "filter": "datum.pricePervCPU != 0"
    },
  ]
}
{{< /graphs/vegalight >}}

## Price per nomalisation value

{{< graphs/vegalight 300 >}}
{
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "http://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/ec2_gen_lnx_na_yearlyprices.csv"},
  "mark": {"type": "point","tooltip": true},
  "encoding": {
    "x": {"field": "generation", "type": "nominal", "title": "Gen", "sort": "y"},
    "y": {"field": "pricePerNomalUnit", "type": "quantitative", "title": "Yearly price per nomal unit"},
    "color": {"field": "Region Code", "type": "nominal"},
    "shape": {"field": "Region Code", "type": "nominal"}
  },
  "transform":[
    {
        "filter": "datum.pricePerNomalUnit != 0"
    },
  ]
}
{{< /graphs/vegalight >}}

{{% children sort="weight" %}}