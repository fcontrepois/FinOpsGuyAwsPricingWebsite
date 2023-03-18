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
  "data": {"url": "http://data.frankcontrepois.com/FinOpsGuyAwsPricingData/region_to_service.csv"},
  "mark": {"type": "rect","tooltip": true},
  "transform": [
    {"filter": "datum.service == '_PAGENAME'"}
  ],
  "encoding": {
    "x": {"field": "regioncode", "type": "nominal", "sort": "", "title": "Region", "axis": {"orient": "top"}},
    "y": {"field": "service", "type": "nominal"}
  }
}
{{< /graphs/vegalight >}}