+++
archetype = "regions"
title = "Regions"
weight = 10
+++

This page is a summary of all regions.

<div id="vis1"></div>

<script>
var vlSpec1 = {
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "http://data.frankcontrepois.com.s3-website-us-east-1.amazonaws.com/FinOpsGuyAwsPricingData/number_of_services_per_region.csv"},
  "mark": "bar",
  "encoding": {
    "x": {"field": "regioncode", "type": "nominal", "sort": "-y", "title": "Region"},
    "y": {"field": "count", "type": "quantitative", "title": "# of services"}
  }
}
vegaEmbed('#vis1', vlSpec1);

</script>


{{% children sort="weight" %}}
