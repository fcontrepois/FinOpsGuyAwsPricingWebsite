+++
archetype = "instance"
title = "{{ replace .Name "-" " " | title }}"
weight = 1
+++

This page is a summary of one instance family (i.e. the part of an instance name before the generation number).

{{% notice style="warning" title="note!" %}}
As of 2023-03-31 only EC2 instance family get a graph.
{{% /notice %}}


{{< graphs/vegalight 100 >}}
{
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "http://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/gen_lnx_na_ppnorm.csv"},
  "mark": {"type": "point","tooltip": true},
  "transform":[
    {"filter": "datum.instanceFamily === '_PAGENAME'"},
    {"filter": "datum.pricePerNomalUnit != 0"}
  ],
  "encoding": {
    "x": {"field": "generation", "type": "nominal", "title": "Gen", "sort": "generation"},
    "y": {"field": "pricePerNomalUnit", "type": "quantitative", "title": "Price per nomal unit"},
    "color": {"field": "Region Code", "type": "nominal"},
    "shape": {"field": "Region Code", "type": "nominal"}
  }
}
{{< /graphs/vegalight >}}