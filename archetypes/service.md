+++
archetype = "service"
title = "{{ replace .Name "-" " " | title }}"
weight = 20
+++

**WARNING**: AWS pricing is inconsistent across services. For example, in Feb 2023, S3 pricing is incomplete for South Africa. 

## Where does the service run?
{{< graphs/vegalight 401 >}}
{
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "https://data.frankcontrepois.com/FinOpsGuyAwsPricingElaboratedData/region_to_service.csv"},
  "mark": {"type": "rect","tooltip": true},
  "transform": [
    {"filter": "datum.service == '_PAGENAME'"}
  ],
  "encoding": {
    "y": {
      "field": "regioncode", 
      "type": "nominal", 
      "sort": "", 
      "title": "Region"
    },
    "x": {
      "field": "service", 
      "type": "nominal",
      "title": "",
      "axis": {"orient": "top", "labelAngle":"-45"}
    }
  }
}
{{< /graphs/vegalight >}}
