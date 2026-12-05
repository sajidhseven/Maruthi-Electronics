const fs = require('fs');
const path = require('path');

const newItemsJson = [
  {
    "name": "Trimmers/Philips MG7922 13-in-1 Multi Grooming Kit.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Philips MG7922 13-in-1 Multi Grooming Kit.webp"
  },
  {
    "name": "Trimmers/Panasonic ER307WS24B Corded.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Panasonic ER307WS24B Corded.webp"
  },
  {
    "name": "Trimmers/Philips Multigroom Series 3000 8-in-1.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Philips Multigroom Series 3000 8-in-1.webp"
  },
  {
    "name": "Trimmers/Wahl Cordless Beard Trimmer with Ear.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Wahl Cordless Beard Trimmer with Ear.webp"
  },
  {
    "name": "Trimmers/Panasonic ER417K44B Nose & Ear Hair Trimmer.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Panasonic ER417K44B Nose & Ear Hair Trimmer.webp"
  },
  {
    "name": "Trimmers/Philips All-in-One Trimmer MG7920.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Philips All-in-One Trimmer MG7920.webp"
  },
  {
    "name": "Trimmers/Philips OneBlade Gen Z Beard Trimmer & Styler",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Philips OneBlade Gen Z Beard Trimmer & Styler"
  },
  {
    "name": "Trimmers/Wahl Groomsman Battery Trimmer.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Wahl Groomsman Battery Trimmer.webp"
  },
  {
    "name": "Trimmers/Wahl All-in-One Rechargeable Beard Trimmer 9854-600B.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Wahl All-in-One Rechargeable Beard Trimmer 9854-600B.webp"
  },
  {
    "name": "Trimmers/Philips 9-in-1 Men's Trimmer.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Philips 9-in-1 Men's Trimmer.webp"
  },
  {
    "name": "Trimmers/Wahl Zero Pro Trimmer.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Wahl Zero Pro Trimmer.webp"
  },
  {
    "name": "Trimmers/Wahl Mini Groomsman 3-in-1 Trimmer.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Wahl Mini Groomsman 3-in-1 Trimmer.webp"
  },
  {
    "name": "Speakers/boAt Stone 1200 Pro.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/boAt Stone 1200 Pro.webp"
  },
  {
    "name": "Speakers/boAt Stone 358 Pro.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/boAt Stone 358 Pro.webp"
  },
  {
    "name": "Speakers/boAt Stone Spinx Pro.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/boAt Stone Spinx Pro.webp"
  },
  {
    "name": "Speakers/boAt Stone 350 Pro Plus.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/boAt Stone 350 Pro Plus.webp"
  },
  {
    "name": "Speakers/boAt Stone 352 Pro.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/boAt Stone 352 Pro.webp"
  },
  {
    "name": "Speakers/boAt Stone 620.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/boAt Stone 620.webp"
  },
  {
    "name": "Speakers/Bose SoundLink Flex Bluetooth Speaker (2nd Gen).webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Bose SoundLink Flex Bluetooth Speaker (2nd Gen).webp"
  },
  {
    "name": "Speakers/Bose SoundLink Home Bluetooth Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Bose SoundLink Home Bluetooth Speaker.webp"
  },
  {
    "name": "Speakers/Bose SoundLink Plus Portable Bluetooth Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Bose SoundLink Plus Portable Bluetooth Speaker.webp"
  },
  {
    "name": "Speakers/Bose SoundLink Micro Portable Speaker (2nd Gen).webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Bose SoundLink Micro Portable Speaker (2nd Gen).webp"
  },
  {
    "name": "Speakers/JBL PartyBox Stage 320.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/JBL PartyBox Stage 320.webp"
  },
  {
    "name": "Speakers/LG XBOOM XO2TBK Wireless Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/LG XBOOM XO2TBK Wireless Speaker.webp"
  },
  {
    "name": "Speakers/Mivi Octave 3 Wireless Bluetooth Speaker.jpg",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Mivi Octave 3 Wireless Bluetooth Speaker.jpg"
  },
  {
    "name": "Speakers/JBL Charge 6.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/JBL Charge 6.webp"
  },
  {
    "name": "Speakers/JBL Flip 7",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/JBL Flip 7"
  },
  {
    "name": "Speakers/JBL PartyBox 720.png",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/JBL PartyBox 720.png"
  },
  {
    "name": "Speakers/LG XBOOM XL5S.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/LG XBOOM XL5S.webp"
  },
  {
    "name": "Speakers/LG XBOOM RNC7 Party Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/LG XBOOM RNC7 Party Speaker.webp"
  },
  {
    "name": "Speakers/LG XBOOM RNC5 Bluetooth Party Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/LG XBOOM RNC5 Bluetooth Party Speaker.webp"
  },
  {
    "name": "Speakers/JBL PartyBox 710.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/JBL PartyBox 710.webp"
  },
  {
    "name": "Speakers/Mivi Play Bluetooth Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Mivi Play Bluetooth Speaker.webp"
  },
  {
    "name": "Speakers/Portronics Nova 40W Portable Bluetooth Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Portronics Nova 40W Portable Bluetooth Speaker.webp"
  },
  {
    "name": "Speakers/Portronics Sono 10W Portable Bluetooth Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Portronics Sono 10W Portable Bluetooth Speaker.webp"
  },
  {
    "name": "Speakers/Philips MMS5634 5.1 Bluetooth Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Philips MMS5634 5.1 Bluetooth Speaker.webp"
  },
  {
    "name": "Speakers/Philips SPA9120B 2.0 Tower Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Philips SPA9120B 2.0 Tower Speaker.webp"
  },
  {
    "name": "Speakers/Samsung Music Studio 5 70W WiFi-Bluetooth Wireless Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Samsung Music Studio 5 70W WiFi-Bluetooth Wireless Speaker.webp"
  },
  {
    "name": "Speakers/Mivi Superbox Classic 120W Portable Bluetooth Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Mivi Superbox Classic 120W Portable Bluetooth Speaker.webp"
  },
  {
    "name": "Speakers/Portronics SoundDrum P 20W Portable Bluetooth Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Portronics SoundDrum P 20W Portable Bluetooth Speaker.webp"
  },
  {
    "name": "Speakers/Mivi Roam 2 Bluetooth Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Mivi Roam 2 Bluetooth Speaker.webp"
  },
  {
    "name": "Speakers/Portronics Fynix Mini 20W Portable Bluetooth Speaker",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Portronics Fynix Mini 20W Portable Bluetooth Speaker"
  },
  {
    "name": "Speakers/Zebronics Party Fyre 100 Portable Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Zebronics Party Fyre 100 Portable Speaker.webp"
  },
  {
    "name": "Speakers/Sony SRS-XB100.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Sony SRS-XB100.webp"
  },
  {
    "name": "Speakers/Zebronics Axon 150 Portable Wireless Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Zebronics Axon 150 Portable Wireless Speaker.webp"
  },
  {
    "name": "Speakers/Zebronics Party Fyre 90 Portable Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Zebronics Party Fyre 90 Portable Speaker.webp"
  },
  {
    "name": "Speakers/Sony ULT Field 1.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Sony ULT Field 1.webp"
  },
  {
    "name": "Speakers/Sony ULT TOWER 9.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Sony ULT TOWER 9.webp"
  },
  {
    "name": "Speakers/Sony SRS-XV800.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Sony SRS-XV800.webp"
  },
  {
    "name": "Speakers/Samsung Sound Tower 160W Bluetooth Party Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Samsung Sound Tower 160W Bluetooth Party Speaker.webp"
  },
  {
    "name": "Speakers/Sony SRS-XV500.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Sony SRS-XV500.webp"
  },
  {
    "name": "Speakers/Sony ULT TOWER 9AC.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Sony ULT TOWER 9AC.webp"
  },
  {
    "name": "Speakers/Zebronics Studio R3 Portable Bluetooth Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Zebronics Studio R3 Portable Bluetooth Speaker.webp"
  },
  {
    "name": "Speakers/Zebronics Thump 700 Party Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Zebronics Thump 700 Party Speaker.webp"
  },
  {
    "name": "Speakers/Zebronics Prima Pro Wireless Bluetooth Speaker.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Zebronics Prima Pro Wireless Bluetooth Speaker.webp"
  },
  {
    "name": "Airpods/boAt Airdopes 200 Plus.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/boAt Airdopes 200 Plus.webp"
  },
  {
    "name": "Airpods/boAt Airdopes Alpha.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/boAt Airdopes Alpha.webp"
  },
  {
    "name": "Airpods/boAt Airdopes 181 Pro.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/boAt Airdopes 181 Pro.webp"
  },
  {
    "name": "Airpods/boAt Airdopes 161.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/boAt Airdopes 161.webp"
  },
  {
    "name": "Airpods/JBL Live Flex 3.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/JBL Live Flex 3.webp"
  },
  {
    "name": "Airpods/Apple AirPods 4.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Apple AirPods 4.webp"
  },
  {
    "name": "Airpods/Apple AirPods 4 with Active Noise Cancellation.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Apple AirPods 4 with Active Noise Cancellation.webp"
  },
  {
    "name": "Airpods/JBL Live Beam 4.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/JBL Live Beam 4.webp"
  },
  {
    "name": "Airpods/JBL Live Beam 3.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/JBL Live Beam 3.webp"
  },
  {
    "name": "Airpods/JBL Wave Beam 2.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/JBL Wave Beam 2.webp"
  },
  {
    "name": "Airpods/Samsung Galaxy Buds4 Pro.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Samsung Galaxy Buds4 Pro.webp"
  },
  {
    "name": "Airpods/Samsung Galaxy Buds3 FE.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Samsung Galaxy Buds3 FE.webp"
  },
  {
    "name": "Airpods/Samsung Galaxy Buds3.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Samsung Galaxy Buds3.webp"
  },
  {
    "name": "Airpods/Samsung Galaxy Buds4",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Samsung Galaxy Buds4"
  },
  {
    "name": "Airpods/Sony WF-1000XM5.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Sony WF-1000XM5.webp"
  },
  {
    "name": "Airpods/Sony WF-C710N.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Sony WF-C710N.webp"
  },
  {
    "name": "Airpods/Sony INZONE Buds WF-G700N.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Sony INZONE Buds WF-G700N.webp"
  },
  {
    "name": "Headphones/Bose QuietComfort Ultra Headphones.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Bose QuietComfort Ultra Headphones.webp"
  },
  {
    "name": "Headphones/boAt Rockerz 650 Pro.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/boAt Rockerz 650 Pro.webp"
  },
  {
    "name": "Headphones/boAt Rockerz 551 ANC Pro.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/boAt Rockerz 551 ANC Pro.webp"
  },
  {
    "name": "Headphones/boAt Rockerz Plus 550.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/boAt Rockerz Plus 550.webp"
  },
  {
    "name": "Headphones/boAt Rockerz Plus 550 ANC.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/boAt Rockerz Plus 550 ANC.webp"
  },
  {
    "name": "Headphones/Bose QuietComfort Ultra Bluetooth Headphones.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Bose QuietComfort Ultra Bluetooth Headphones.webp"
  },
  {
    "name": "Headphones/boAt Rockerz Plus 450 ANC.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/boAt Rockerz Plus 450 ANC.webp"
  },
  {
    "name": "Headphones/Bose QuietComfort 45.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Bose QuietComfort 45.webp"
  },
  {
    "name": "Headphones/boAt Rockerz 512 ANC.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/boAt Rockerz 512 ANC.webp"
  },
  {
    "name": "Headphones/Bose QuietComfort Headphones.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Bose QuietComfort Headphones.webp"
  },
  {
    "name": "Headphones/JBL Tune 770NC.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/JBL Tune 770NC.webp"
  },
  {
    "name": "Headphones/JBL Tour One M3.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/JBL Tour One M3.webp"
  },
  {
    "name": "Headphones/JBL Tune 510BT.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/JBL Tune 510BT.webp"
  },
  {
    "name": "Headphones/JBL Tune 720BT.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/JBL Tune 720BT.webp"
  },
  {
    "name": "Headphones/Sony WH-1000XM6.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Sony WH-1000XM6.webp"
  },
  {
    "name": "Headphones/JBL Live 770NC.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/JBL Live 770NC.webp"
  },
  {
    "name": "Headphones/Sony WH-1000XM5.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Sony WH-1000XM5.webp"
  },
  {
    "name": "Headphones/JBL Tune 780NC.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/JBL Tune 780NC.webp"
  },
  {
    "name": "Headphones/Sony WH-CH520",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Sony WH-CH520"
  },
  {
    "name": "Headphones/Sony ULT Wear.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Sony ULT Wear.webp"
  },
  {
    "name": "Headphones/Sony WH-CH720N.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Sony WH-CH720N.webp"
  },
  {
    "name": "Water Purifiers/A. O. Smith ProPlanet P3.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/A. O. Smith ProPlanet P3.webp"
  },
  {
    "name": "Water Purifiers/Aquaguard Aspire Blaze Hot 2X RO+UV.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Aquaguard Aspire Blaze Hot 2X RO+UV.webp"
  },
  {
    "name": "Water Purifiers/A. O. Smith Z1.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/A. O. Smith Z1.webp"
  },
  {
    "name": "Water Purifiers/A. O. Smith ProPlanet P4.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/A. O. Smith ProPlanet P4.webp"
  },
  {
    "name": "Water Purifiers/Aquaguard Enrich Marvel RO+UV+UF+CU+ALK+2X.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Aquaguard Enrich Marvel RO+UV+UF+CU+ALK+2X.webp"
  },
  {
    "name": "Water Purifiers/A. O. Smith Z2+.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/A. O. Smith Z2+.webp"
  },
  {
    "name": "Water Purifiers/A. O. Smith ProPlanet P5.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/A. O. Smith ProPlanet P5.webp"
  },
  {
    "name": "Water Purifiers/Aquaguard Sure Delight 2X Aquasaver RO+UV+UF+MC.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Aquaguard Sure Delight 2X Aquasaver RO+UV+UF+MC.webp"
  },
  {
    "name": "Water Purifiers/Aquaguard Ritz Pro RO+UV+Copper.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Aquaguard Ritz Pro RO+UV+Copper.webp"
  },
  {
    "name": "Water Purifiers/A. O. Smith ProPlanet P6.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/A. O. Smith ProPlanet P6.webp"
  },
  {
    "name": "Water Purifiers/Aquaguard Sure Delight 2X RO+UV.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Aquaguard Sure Delight 2X RO+UV.webp"
  },
  {
    "name": "Water Purifiers/KENT Supreme Plus Neo RO Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/KENT Supreme Plus Neo RO Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/KENT Grand Plus RO Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/KENT Grand Plus RO Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/KENT Supreme Plus RO Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/KENT Supreme Plus RO Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/Pureit Revito Prime 8L RO Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Pureit Revito Prime 8L RO Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/Havells FAB NEO Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Havells FAB NEO Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/Havells Albus RO+UF Water Purifier",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Havells Albus RO+UF Water Purifier"
  },
  {
    "name": "Water Purifiers/Pureit Eco Water Saver RO+UV+MF+Mineral Water Purifier.jpg",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Pureit Eco Water Saver RO+UV+MF+Mineral Water Purifier.jpg"
  },
  {
    "name": "Water Purifiers/Native by Urban Company M1 Copper Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Native by Urban Company M1 Copper Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/Havells FAB PRO Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Havells FAB PRO Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/Pureit Vital Pro Mineral RO+MF+UV Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Pureit Vital Pro Mineral RO+MF+UV Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/Pureit Vital Max RO+UV+MP Water Purifier.jpg",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Pureit Vital Max RO+UV+MP Water Purifier.jpg"
  },
  {
    "name": "Water Purifiers/Urban Company Native M2 Water Purifier",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Urban Company Native M2 Water Purifier"
  },
  {
    "name": "Water Purifiers/V-Guard Aurina 2X RO UV UF Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/V-Guard Aurina 2X RO UV UF Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/Urban Company Native M1 Pro Water Purifier.jpg",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Urban Company Native M1 Pro Water Purifier.jpg"
  },
  {
    "name": "Water Purifiers/Pureit Vital Max 7L RO + UV + MP Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Pureit Vital Max 7L RO + UV + MP Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/Urban Company Native M3 Pro.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Urban Company Native M3 Pro.webp"
  },
  {
    "name": "Water Purifiers/V-Guard Rejive 2X RO UF Alkaline Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/V-Guard Rejive 2X RO UF Alkaline Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/V-Guard RequPro True High Recovery RO UV UF Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/V-Guard RequPro True High Recovery RO UV UF Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/Urban Company Native M0 RO Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Urban Company Native M0 RO Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/V-Guard Zenora 2X RO UV UF Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/V-Guard Zenora 2X RO UV UF Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/V-Guard Zenora RO UV MF Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/V-Guard Zenora RO UV MF Water Purifier.webp"
  },
  {
    "name": "Water Purifiers/V-Guard Zenora RO UF Water Purifier.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/V-Guard Zenora RO UF Water Purifier.webp"
  },
  {
    "name": "Mixer Grinders/Bajaj Rex 500W 3 Jars Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bajaj Rex 500W 3 Jars Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Bajaj Military Series REX 750W 4 Jar Mixer Grinder.jpg",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bajaj Military Series REX 750W 4 Jar Mixer Grinder.jpg"
  },
  {
    "name": "Mixer Grinders/Bosch Truemixx Pro 1000 W Mixer Grinder 4 Jar.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bosch Truemixx Pro 1000 W Mixer Grinder 4 Jar.webp"
  },
  {
    "name": "Mixer Grinders/Butterfly Matchless 750W Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Butterfly Matchless 750W Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Butterfly Hero 500W Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Butterfly Hero 500W Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Bosch MG4413C4PI TrueMixx 750 W.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bosch MG4413C4PI TrueMixx 750 W.webp"
  },
  {
    "name": "Mixer Grinders/Bajaj Ninja Series QuartzMax 750W Juicer Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bajaj Ninja Series QuartzMax 750W Juicer Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Bosch TrueMixx Pro MGM8842DIN 1000 W.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bosch TrueMixx Pro MGM8842DIN 1000 W.webp"
  },
  {
    "name": "Mixer Grinders/Bajaj Military Series Glamore 1000W 4 Jar Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bajaj Military Series Glamore 1000W 4 Jar Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Bosch TrueMixx Pro 750 W Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bosch TrueMixx Pro 750 W Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Havells Hexo Punch 900 W Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Havells Hexo Punch 900 W Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Butterfly Stallion 750 Mixer Grinder 4 Jars.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Butterfly Stallion 750 Mixer Grinder 4 Jars.webp"
  },
  {
    "name": "Mixer Grinders/Panasonic MX-AC220 550 W 2 Jars Super Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Panasonic MX-AC220 550 W 2 Jars Super Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Butterfly Xeno 750W Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Butterfly Xeno 750W Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Havells Hexo 1100 W Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Havells Hexo 1100 W Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Panasonic MX-AC310 550 W Mixer Grinder 3 Jars.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Panasonic MX-AC310 550 W Mixer Grinder 3 Jars.webp"
  },
  {
    "name": "Mixer Grinders/Havells Hydro Plus 1000 W 3 Jar Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Havells Hydro Plus 1000 W 3 Jar Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Havells Stilus XL 500 Watts Juicer Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Havells Stilus XL 500 Watts Juicer Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Butterfly Xeno Pro 750W 4 Jars.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Butterfly Xeno Pro 750W 4 Jars.webp"
  },
  {
    "name": "Mixer Grinders/Havells Hexo Plus 1100W 4 Jar Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Havells Hexo Plus 1100W 4 Jar Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Preethi Boltz Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Preethi Boltz Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Philips Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Philips Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Preethi Zion Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Preethi Zion Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Philips 750 W Mixer Grinder",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Philips 750 W Mixer Grinder"
  },
  {
    "name": "Mixer Grinders/Panasonic MX-AC560 Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Panasonic MX-AC560 Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Philips Viva Collection Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Philips Viva Collection Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Preethi Diamond Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Preethi Diamond Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Philips 750W Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Philips 750W Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Philips Mixer Grinder, 750W Turbo Motor 4 Jars",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Philips Mixer Grinder, 750W Turbo Motor 4 Jars"
  },
  {
    "name": "Mixer Grinders/Panasonic MX-AV325 600 Watt 3 Jars Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Panasonic MX-AV325 600 Watt 3 Jars Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Prestige Apex 500W Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Prestige Apex 500W Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Sujata Powermatic Maxima 900W Juicer Mixer Grinder.jpg",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Sujata Powermatic Maxima 900W Juicer Mixer Grinder.jpg"
  },
  {
    "name": "Mixer Grinders/Prestige Endura 1000W Mixer Grinder 6 Jars.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Prestige Endura 1000W Mixer Grinder 6 Jars.webp"
  },
  {
    "name": "Mixer Grinders/Prestige Endura 1000W Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Prestige Endura 1000W Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Sujata Powermatic Plus 900 Watts Juicer Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Sujata Powermatic Plus 900 Watts Juicer Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Sujata Dynamix 900 W Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Sujata Dynamix 900 W Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Preethi Zodiac Mixer Grinder.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Preethi Zodiac Mixer Grinder.webp"
  },
  {
    "name": "Mixer Grinders/Preethi Zodiac Glitter Mixer Grinder + Food Processor.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Preethi Zodiac Glitter Mixer Grinder + Food Processor.webp"
  },
  {
    "name": "Microwave/Godrej Microwave Oven GMS 22A.jpg",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Godrej Microwave Oven GMS 22A.jpg"
  },
  {
    "name": "Microwave/Godrej 20 L Solo Microwave Oven GMX 20SA2.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Godrej 20 L Solo Microwave Oven GMX 20SA2.webp"
  },
  {
    "name": "Microwave/IFB 20 L Solo Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/IFB 20 L Solo Microwave Oven.webp"
  },
  {
    "name": "Microwave/IFB 25 L Convection Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/IFB 25 L Convection Microwave Oven.webp"
  },
  {
    "name": "Microwave/Godrej 20 L Solo Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Godrej 20 L Solo Microwave Oven.webp"
  },
  {
    "name": "Microwave/IFB 30BRC3 30 L Convection Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/IFB 30BRC3 30 L Convection Microwave Oven.webp"
  },
  {
    "name": "Microwave/IFB 23BC5 23 L Convection Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/IFB 23BC5 23 L Convection Microwave Oven.webp"
  },
  {
    "name": "Microwave/Godrej 25 L Solo Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Godrej 25 L Solo Microwave Oven.webp"
  },
  {
    "name": "Microwave/Godrej 23 L Convection Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Godrej 23 L Convection Microwave Oven.webp"
  },
  {
    "name": "Microwave/IFB 30BRC4 30 L Rotisserie Convection Microwave Oven",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/IFB 30BRC4 30 L Rotisserie Convection Microwave Oven"
  },
  {
    "name": "Microwave/Panasonic 23 Litres Convection Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Panasonic 23 Litres Convection Microwave Oven.webp"
  },
  {
    "name": "Microwave/LG 32 L Convection Microwave Oven MC3286BLU.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/LG 32 L Convection Microwave Oven MC3286BLU.webp"
  },
  {
    "name": "Microwave/Panasonic 20 L Solo Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Panasonic 20 L Solo Microwave Oven.webp"
  },
  {
    "name": "Microwave/Magicook Pro 20L Convection Microwave.jpg",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Magicook Pro 20L Convection Microwave.jpg"
  },
  {
    "name": "Microwave/LG MC2146BV 21 L Convection Microwave Oven.jpg",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/LG MC2146BV 21 L Convection Microwave Oven.jpg"
  },
  {
    "name": "Microwave/Panasonic 25 Litres Solo Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Panasonic 25 Litres Solo Microwave Oven.webp"
  },
  {
    "name": "Microwave/LG 32 L Convertible Microwave Oven with Air Fry Charcoal Lighting Heater.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/LG 32 L Convertible Microwave Oven with Air Fry Charcoal Lighting Heater.webp"
  },
  {
    "name": "Microwave/LG 28 L Convection Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/LG 28 L Convection Microwave Oven.webp"
  },
  {
    "name": "Microwave/LG 20 Ltrs Solo Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/LG 20 Ltrs Solo Microwave Oven.webp"
  },
  {
    "name": "Microwave/Panasonic 20L Grill Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Panasonic 20L Grill Microwave Oven.webp"
  },
  {
    "name": "Microwave/Samsung 23 L Solo Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Samsung 23 L Solo Microwave Oven.webp"
  },
  {
    "name": "Microwave/Panasonic 27 L Convection Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Panasonic 27 L Convection Microwave Oven.webp"
  },
  {
    "name": "Microwave/Samsung Grill Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Samsung Grill Microwave Oven.webp"
  },
  {
    "name": "Microwave/Samsung 28 L Convection Microwave Oven with Curd Making.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Samsung 28 L Convection Microwave Oven with Curd Making.webp"
  },
  {
    "name": "Microwave/Samsung 32 L Convection Microwave Oven.jpg",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Samsung 32 L Convection Microwave Oven.jpg"
  },
  {
    "name": "Microwave/Whirlpool 30 L Convection Microwave Oven",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Whirlpool 30 L Convection Microwave Oven"
  },
  {
    "name": "Microwave/Whirlpool 20 L Solo Microwave Oven (MAGICOOK PRO 20SE BLACK).webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Whirlpool 20 L Solo Microwave Oven (MAGICOOK PRO 20SE BLACK).webp"
  },
  {
    "name": "Microwave/Whirlpool 25 L Convection Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Whirlpool 25 L Convection Microwave Oven.webp"
  },
  {
    "name": "Microwave/Samsung 28 L Slim Fry Convection Microwave Oven.webp",
    "url": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Samsung 28 L Slim Fry Convection Microwave Oven.webp"
  }
];

const updates = {};
for (const item of newItemsJson) {
  const parts = item.name.split('/');
  if (parts.length === 2) {
    const folder = parts[0];
    const fname = parts[1];
    if (!updates[folder]) updates[folder] = [];
    updates[folder].push({ name: fname, image: item.url });
  }
}

const cjsFile = path.join(__dirname, 'gen_products.cjs');
let cjsContent = fs.readFileSync(cjsFile, 'utf8');

// If gen_products.cjs already has Trimmers, this script might duplicate or fail to add.
// Wait, my python/node scripts failed earlier, so it doesn't have it.
let newCatsStr = "";
for (const [folder, items] of Object.entries(updates)) {
    newCatsStr += '  "' + folder + '": [\n';
    const itemStrs = items.map(item => '    { "name": "' + item.name + '", "image": "' + item.image + '" }');
    newCatsStr += itemStrs.join(',\n');
    newCatsStr += '\n  ],\n';
}

// Find "Wine Glass" to append these properly to RAW_INPUT.
cjsContent = cjsContent.replace(/(  "Wine Glass": \[[^\]]*\]\n)(\};)/s, (match, p1, p2) => {
    return p1.replace(/\]\n$/, '],\n') + newCatsStr.replace(/,\n$/, '\n') + p2;
});

// Update CATEGORY_SLUGS
cjsContent = cjsContent.replace(/(const CATEGORY_SLUGS = \{[^}]*)(};\n)/s, (match, p1, p2) => {
    let addSlugs = "";
    for (const folder of Object.keys(updates)) {
        if (!p1.includes('"' + folder + '"')) {
            addSlugs += ',\\n  "' + folder + '":"' + folder.toLowerCase().replace(/\\s+/g, '-') + '"';
        }
    }
    return p1.trim() + addSlugs.replace(/\\n/g, '\n') + "\n" + p2;
});

// Update CAT_PREFIX
cjsContent = cjsContent.replace(/(const CAT_PREFIX = \{[^}]*)(};\n)/s, (match, p1, p2) => {
    let addPrefixes = "";
    for (const folder of Object.keys(updates)) {
        if (!p1.includes('"' + folder + '"')) {
            const pfx = folder.substring(0,2).toLowerCase();
            addPrefixes += ',\\n  "' + folder + '":"' + pfx + '"';
        }
    }
    return p1.trim() + addPrefixes.replace(/\\n/g, '\n') + "\n" + p2;
});

fs.writeFileSync(cjsFile, cjsContent, 'utf8');

const { execSync } = require('child_process');
execSync('node ' + cjsFile);
console.log('Successfully updated gen_products.cjs and generated Products.js with ALL new products!');
