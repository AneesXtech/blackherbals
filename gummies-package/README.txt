BlackRoc Shilajit Gummies – product page package
=================================================

index.html            The full page (HTML + CSS + JS in one file). Double-click to open.
images/               Every image the page uses (dark-luxury studio shots + rendered cards).
images/src/           Design sources of the 5 gallery images (gummies-01 ... 05).
                      Edit the .html, then run render.ps1 to re-make the .jpg files
                      (needs Google Chrome installed).
videos/               Optional local portrait (9:16) .mp4 videos if you switch from YouTube embeds.

Settings at the top of the <script> in index.html:
  VARIANT_ID, PRICE, COMPARE   live Shopify product (variant 53106510987606, £39.99 / £65.00)
  BUNDLES                      Buy 1 / Buy 2 Get 1 Free
  REVIEWS, HIST, RATING        real Judge.me resin reviews (replace with gummy reviews later)
  SITE_VIDEOS                  All 9 videos from blackrocherbals.com & @Blackrocherbals
  SLIDES                       9 gallery images
  FAQS                         questions and answers

Before going live
  1. Shopify admin > Discounts > Buy X get Y (automatic): buy 2 get 1 free.
     Without it, checkout charges for every jar.
  2. On Shopify, upload the images in images/ to Files and replace "images/..." paths with the CDN links.
