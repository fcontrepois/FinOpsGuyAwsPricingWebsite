+++
archetype = "instance"
title = "{{ replace .Name "-" " " | title }}"
weight = 1
+++

This page is a summary of one type of instance.

{{ partial "instancegraphs.html" . }}

