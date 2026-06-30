# Render Blueprint — Psyche
# The frontend is a zero-build static app (currently served by Netlify).
# The Python analysis layer is the ONE piece that needs a server, because
# static hosts can't run Python — so it lives here as a scheduled cron job.
#
# Deploy: push this repo, then Render Dashboard > New > Blueprint > pick this repo.

services:
  # Offline analysis: real percentiles + KMeans archetypes over the readings table.
  - type: cron
    name: psyche-analysis
    runtime: python
    schedule: "0 3 * * *"             # daily 03:00 UTC — quotes required by YAML
    buildCommand: pip install -r requirements.txt
    startCommand: python analysis/psyche_analysis.py
    plan: starter                     # cron has no free tier (min ~$1/mo)
    envVars:
      - key: SUPABASE_URL
        sync: false                   # set the value in the Render dashboard
      - key: SUPABASE_SERVICE_KEY
        sync: false

  # OPTIONAL — only if you want the frontend on Render instead of Netlify.
  # Uncomment to serve the static app here too.
  # - type: web
  #   name: psyche-web
  #   runtime: static
  #   buildCommand: ""
  #   staticPublishPath: .
