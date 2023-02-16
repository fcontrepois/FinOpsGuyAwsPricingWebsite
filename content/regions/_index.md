+++
archetype = "regions"
title = "Regions"
weight = 10
+++

This page is a summary of all regions.

<div id="vis1"></div>

<h2>Some standard prices to help measure the cost efficiency of a region</h2>
<div id="vis2"></div>

<script>
var vlSpec1 = {
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "/csv/number_of_services_per_region.csv"},
  "mark": "bar",
  "encoding": {
    "x": {"field": "regioncode", "type": "nominal", "sort": "-y", "title": "Region"},
    "y": {"field": "count", "type": "quantitative", "title": "# of services"}
  }
}
vegaEmbed('#vis1', vlSpec1);

var vlSpec2 = {
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "/csv/s3FirstGbPerRegion.csv"},
  "mark": "bar",
  "encoding": {
    "x": {"field": "Region Code", "type": "nominal", "sort": "y", "title": "Region"},
    "y": {"field": "PricePerUnit", "type": "quantitative", "title": "Price per unit"}
  }
}
vegaEmbed('#vis2', vlSpec2);

</script>


{{% children sort="weight" %}}
