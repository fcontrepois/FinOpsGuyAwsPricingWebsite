+++
archetype = "regions"
title = "{{ replace .Name "-" " " | title }}"
weight = 1
+++

This page is a summary of all regions.

{{ partial "regionsgraphs.html" . }}

{{% children sort="weight" %}}
