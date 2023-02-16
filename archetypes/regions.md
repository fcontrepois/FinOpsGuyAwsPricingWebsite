+++
archetype = "regions"
title = "{{ replace .Name "-" " " | title }}"
weight = 10
+++

This page is a summary of all regions. 

## Why care about regions?
Why do we care about regions? AWS price lists are per region, it seems that AWS costs are driven by location, this is probably a mix of real-estate prices, energy costs, and probably taxes. I did not include salaries as I assume that in an AWS datacentre there are not many humans. 
{{ partial "regionspricegraph.html" . }}

## Not all regions are created equal (in term of services)
The other important topic about regions is that not every region has every service, some regions have more services than other.

{{ partial "regionstoservicesgraph.html" . }}

## Sustainability
The third important element is how green is a datacentre? Unfortunatly the data is not easily available, but I will search and see how to include being green as part of this page. 

## If you want to deep dive on a specific region click below

{{% children sort="weight" %}}
