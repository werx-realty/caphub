import json
from PIL import Image,ImageDraw
im=Image.new('RGB',(1024,1024),'#2f7bff');d=ImageDraw.Draw(im)
d.rounded_rectangle([212,292,812,732],80,outline='white',width=56)
for x,y,w in((320,470,150),(530,470,174),(320,574,230),(610,574,94)):d.rounded_rectangle([x,y,x+w,y+52],26,fill='white')
for s in(180,192,512):im.resize((s,s),Image.LANCZOS).save(f'web/icon-{s}.png')
json.dump({"name":"HUBZE Captions","short_name":"Captions","start_url":"/","display":"standalone","orientation":"portrait","background_color":"#121317","theme_color":"#1b1d22","icons":[{"src":"/icon-192.png","sizes":"192x192","type":"image/png"},{"src":"/icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]},open('web/manifest.webmanifest','w'),indent=1)
