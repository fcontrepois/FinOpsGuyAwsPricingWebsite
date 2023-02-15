+++
archetype = "region"
title = "{{ replace .Name "-" " " | title }}"
weight = 10
+++

This page is a summary of one region.

{{ partial "regionsgraphs.html" . }}

{{% children sort="weight" %}}
