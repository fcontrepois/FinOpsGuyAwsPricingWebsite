+++
archetype = "instance"
title = "{{ replace .Name "-" " " | title }}"
weight = 1
+++

This page is a summary of one instance family (i.e. the part of an instance name before the generation number).


{{< graphs/vegalight 100 >}}
{
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "http://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/ec2_gen_lnx_na_yearlyprices.csv"},
  "mark": {"type": "point","tooltip": true},
  "transform":[
    {"filter": "datum.instanceFamily === '_PAGENAME'"},
    {"filter": "datum.pricePerNomalUnit != 0"}
  ],
  "encoding": {
    "x": {"field": "generation", "type": "nominal", "title": "Gen", "sort": "generation"},
    "y": {"field": "pricePerNomalUnit", "type": "quantitative", "title": "Yearly price per nomal unit"},
    "color": {"field": "Region Code", "type": "nominal"},
    "shape": {"field": "Region Code", "type": "nominal"}
  }
}
{{< /graphs/vegalight >}}