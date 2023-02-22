+++
archetype = "regions"
title = "Regions"
weight = 10
+++

This page is a summary of all regions. 

## Why care about regions?
Why do we care about regions? AWS price lists are per region, it seems that AWS costs are driven by location, this is probably a mix of real-estate prices, energy costs, and probably taxes. I did not include salaries as I assume that in an AWS datacentre there are not many humans. 
<div id="vis2"></div>

<script>
var vlSpec2 = {
  $schema: 'https://vega.github.io/schema/vega-lite/v5.json',
  "data": {"url": "http://data.frankcontrepois.com.s3-website-us-east-1.amazonaws.com/FinOpsGuyAwsPricingData/s3FirstGbPerRegion.csv"},
  "mark": "bar",
  "encoding": {
    "x": {"field": "Region Code", "type": "nominal", "sort": "y", "title": "Region"},
    "y": {"field": "PricePerUnit", "type": "quantitative", "title": "Price per unit"}
  }
}
vegaEmbed('#vis2', vlSpec2);

</script>


## Not all regions are created equal (in term of services)
The other important topic about regions is that not every region has every service, some regions have more services than other.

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


## Sustainability
The third important element is how green is a datacentre? Unfortunatly the data is not easily available, but I will search and see how to include being green as part of this page. 

## If you want to deep dive on a specific region click below

{{% children sort="weight" %}}
