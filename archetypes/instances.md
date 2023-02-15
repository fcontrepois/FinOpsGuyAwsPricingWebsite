+++
archetype = "instances"
title = "{{ replace .Name "-" " " | title }}"
weight = 30
+++

This page is a summary of all instances.

{{ partial "instancesgraphs.html" . }}

{{% children sort="weight" %}}
