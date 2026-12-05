const fs = require('fs');
const path = require('path');

const RAW_INPUT = {
  "Storage Container": [
    { "name": "Signoraware Modular Container Oval No.3, 1.7 litre.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Storage%20Container/Signoraware%20Modular%20Container%20Oval%20No.3,%201.7%20litre.jpg" },
    { "name": "Signoraware Modular Plastic Storage Container Round, Set of 4.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Storage%20Container/Signoraware%20Modular%20Plastic%20Storage%20Container%20Round,%20Set%20of%204.jpg" },
    { "name": "Signoraware Modular Square 1.2 Litre.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Storage%20Container/Signoraware%20Modular%20Square%201.2%20Litre.jpg" },
    { "name": "Milton Cool Touch - Rectangular Container.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Storage%20Container/Milton%20Cool%20Touch%20-%20Rectangular%20Container.jpg" },
    { "name": "Milton Cool Touch - Square Container.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Storage%20Container/Milton%20Cool%20Touch%20-%20Square%20Container.jpg" },
    { "name": "Milton Silo Containers.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Storage%20Container/Milton%20Silo%20Containers.jpg" },
    { "name": "Milton Square Containers for Kitchen Storage - Set of 6.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Storage%20Container/Milton%20Square%20Containers%20for%20Kitchen%20Storage%20-%20Set%20of%206.jpg" },
    { "name": "Milton Store It Storage Container.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Storage%20Container/Milton%20Store%20It%20Storage%20Container.jpg" },
    { "name": "Signoraware Modular Container Oval No.1, 500ml.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Storage%20Container/Signoraware%20Modular%20Container%20Oval%20No.1,%20500ml.jpg" },
    { "name": "Signoraware Modular Container Oval No.2, 1.1 litre.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Storage%20Container/Signoraware%20Modular%20Container%20Oval%20No.2,%201.1%20litre.jpg" }
  ],
  "Tabs": [
    { "name": "HONOR Pad 10.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/HONOR%20Pad%2010.jpg" },
    { "name": "HONOR Pad V9.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/HONOR%20Pad%20V9.jpg" },
    { "name": "HONOR Pad X9a.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/HONOR%20Pad%20X9a.jpg" },
    { "name": "HONOR_MagicPad2.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/HONOR_MagicPad2.jpg" },
    { "name": "Lenovo Idea Tab Plus.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/Lenovo%20Idea%20Tab%20Plus.webp" },
    { "name": "Lenovo Idea Tab Pro Gen 2.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/Lenovo%20Idea%20Tab%20Pro%20Gen%202.webp" },
    { "name": "Lenovo Legion Tab Gen 5.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/Lenovo%20Legion%20Tab%20Gen%205.webp" },
    { "name": "Lenovo Tab M11.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/Lenovo%20Tab%20M11.webp" },
    { "name": "Lenovo Yoga Tab Gen 2.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/Lenovo%20Yoga%20Tab%20Gen%202.webp" },
    { "name": "OnePlus Pad 2.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/OnePlus%20Pad%202.webp" },
    { "name": "OnePlus Pad Go 2.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/OnePlus%20Pad%20Go%202.webp" },
    { "name": "OnePlus Pad Go.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/OnePlus%20Pad%20Go.webp" },
    { "name": "OnePlus Pad.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/OnePlus%20Pad.webp" },
    { "name": "OPPO Pad 5.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/OPPO%20Pad%205.jpg" },
    { "name": "OPPO Pad Air.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/OPPO%20Pad%20Air.jpg" },
    { "name": "OPPO Pad SE.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/OPPO%20Pad%20SE.jpg" },
    { "name": "realme Pad 2 Lite.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/realme%20Pad%202%20Lite.webp" },
    { "name": "realme Pad 2.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/realme%20Pad%202.webp" },
    { "name": "realme Pad Mini.png", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/realme%20Pad%20Mini.png" },
    { "name": "realme Pad X.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/realme%20Pad%20X.jpg" },
    { "name": "REDMI Pad 2 Pro 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/REDMI%20Pad%202%20Pro%205G.jpg" },
    { "name": "Samsung_Galaxy_Tab_S10_FE_Plus.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/Samsung_Galaxy_Tab_S10_FE_Plus.jpg" },
    { "name": "Samsung_Galaxy_Tab_S10_FE.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/Samsung_Galaxy_Tab_S10_FE.jpg" },
    { "name": "Samsung_Galaxy_Tab_S11_Ultra.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/Samsung_Galaxy_Tab_S11_Ultra.jpg" },
    { "name": "Samsung_Galaxy_Tab_S11.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/Samsung_Galaxy_Tab_S11.jpg" },
    { "name": "Xiaomi Pad 7 Pro.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/Xiaomi%20Pad%207%20Pro.jpg" },
    { "name": "Xiaomi Pad 7.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/Xiaomi%20Pad%207.jpg" },
    { "name": "Xiaomi_Pad_7_Ultra.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/Xiaomi_Pad_7_Ultra.jpg" }
  ],
  "Television": [
    { "name": "Hisense 32 Inch QLED HD Ready Smart Google TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Hisense%2032%20Inch%20QLED%20HD%20Ready%20Smart%20Google%20TV.webp" },
    { "name": "Hisense 65E6N 4K Ultra HD Smart Google TV", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Hisense%2065E6N%204K%20Ultra%20HD%20Smart%20Google%20TV" },
    { "name": "Hisense 65E8S ULED Mini LED Smart AI TV.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Hisense%2065E8S%20ULED%20Mini%20LED%20Smart%20AI%20TV.jpg" },
    { "name": "Hisense E7s Pro 65 Inch QLED Ultra HD 4K Smart VIDAA TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Hisense%20E7s%20Pro%2065%20Inch%20QLED%20Ultra%20HD%204K%20Smart%20VIDAA%20TV.webp" },
    { "name": "LG OLED AI B5 4K Smart TV 2025.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/LG%20OLED%20AI%20B5%204K%20Smart%20TV%202025.webp" },
    { "name": "LG OLED evo AI C6 4K Smart TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/LG%20OLED%20evo%20AI%20C6%204K%20Smart%20TV.webp" },
    { "name": "LG QNED65 AI 4K UHD Mini LED Smart webOS TV 2026.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/LG%20QNED65%20AI%204K%20UHD%20Mini%20LED%20Smart%20webOS%20TV%202026.webp" },
    { "name": "LG Ultra HD 4K LED Smart webOS TV 2026.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/LG%20Ultra%20HD%204K%20LED%20Smart%20webOS%20TV%202026.webp" },
    { "name": "OnePlus 43Y1 Y Series Full HD LED Smart Android TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/OnePlus%2043Y1%20Y%20Series%20Full%20HD%20LED%20Smart%20Android%20TV.webp" },
    { "name": "OnePlus 55U1 Series 4K Ultra HD LED Smart Android TV", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/OnePlus%2055U1%20Series%204K%20Ultra%20HD%20LED%20Smart%20Android%20TV" },
    { "name": "OnePlus Q1 Series 55-inch 4K QLED TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/OnePlus%20Q1%20Series%2055-inch%204K%20QLED%20TV.webp" },
    { "name": "OnePlus Y1S Edge 43 Inch LED Full HD.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/OnePlus%20Y1S%20Edge%2043%20Inch%20LED%20Full%20HD.webp" },
    { "name": "OnePlus Y1S Pro 55 Inch 4K LED Smart Android TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/OnePlus%20Y1S%20Pro%2055%20Inch%204K%20LED%20Smart%20Android%20TV.webp" },
    { "name": "Samsung 55 inch Crystal UHD 4K Vision AI 2026 Smart TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Samsung%2055%20inch%20Crystal%20UHD%204K%20Vision%20AI%202026%20Smart%20TV.webp" },
    { "name": "Samsung Crystal UHD U8500H 4K Smart TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Samsung%20Crystal%20UHD%20U8500H%204K%20Smart%20TV.webp" },
    { "name": "Samsung Micro RGB R95H 4K Smart TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Samsung%20Micro%20RGB%20R95H%204K%20Smart%20TV.webp" },
    { "name": "Samsung Neo QLED 4K Vision AI 2026 Smart TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Samsung%20Neo%20QLED%204K%20Vision%20AI%202026%20Smart%20TV.webp" },
    { "name": "Sony BRAVIA 3 55-inch 4K Google TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Sony%20BRAVIA%203%2055-inch%204K%20Google%20TV.webp" },
    { "name": "Sony BRAVIA 3 II 4K HDR AI Google TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Sony%20BRAVIA%203%20II%204K%20HDR%20AI%20Google%20TV.webp" },
    { "name": "Sony BRAVIA 7 II 55-inch True RGB 4K Google TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Sony%20BRAVIA%207%20II%2055-inch%20True%20RGB%204K%20Google%20TV.webp" },
    { "name": "Sony BRAVIA 8 II 65-inch OLED 4K TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Sony%20BRAVIA%208%20II%2065-inch%20OLED%204K%20TV.webp" },
    { "name": "Sony BRAVIA 9 II True RGB 4K Google TV.png", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Sony%20BRAVIA%209%20II%20True%20RGB%204K%20Google%20TV.png" },
    { "name": "TCL 43P7K 4K QLED Google TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/TCL%2043P7K%204K%20QLED%20Google%20TV.webp" },
    { "name": "TCL 50P7L QLED Google TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/TCL%2050P7L%20QLED%20Google%20TV.webp" },
    { "name": "TCL 55C6K Premium QD-Mini LED TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/TCL%2055C6K%20Premium%20QD-Mini%20LED%20TV.webp" },
    { "name": "TCL 65C6K Premium QD-Mini LED TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/TCL%2065C6K%20Premium%20QD-Mini%20LED%20TV.webp" },
    { "name": "TCL 65P8L QD-Mini LED TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/TCL%2065P8L%20QD-Mini%20LED%20TV.webp" },
    { "name": "Xiaomi A Series 80 cm Smart Google TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Xiaomi%20A%20Series%2080%20cm%20Smart%20Google%20TV.webp" },
    { "name": "Xiaomi FX Series 55 Inch Ultra HD 4K LED Smart TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Xiaomi%20FX%20Series%2055%20Inch%20Ultra%20HD%204K%20LED%20Smart%20TV.webp" },
    { "name": "Xiaomi TV FX Mini LED.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Xiaomi%20TV%20FX%20Mini%20LED.webp" },
    { "name": "Xiaomi X Pro QLED Series 2025 Smart TV 4K Ultra HD.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Xiaomi%20X%20Pro%20QLED%20Series%202025%20Smart%20TV%204K%20Ultra%20HD.webp" },
    { "name": "Xiaomi X Series 138cm 4K Ultra HD Google TV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Television/Xiaomi%20X%20Series%20138cm%204K%20Ultra%20HD%20Google%20TV.webp" }
  ],
  "Vacuum cleaners": [
    { "name": "Butterfly Emerald Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Butterfly%20Emerald%20Gas%20Stove.jpg" },
    { "name": "Butterfly Grand Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Butterfly%20Grand%20Gas%20Stove.jpg" },
    { "name": "Butterfly Rapid Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Butterfly%20Rapid%20Gas%20Stove.jpg" },
    { "name": "Butterfly Smart Glass Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Butterfly%20Smart%20Glass%20Gas%20Stove.jpg" },
    { "name": "Eureka Forbes Kordfree K20 Supersilent Vacuum Cleaner.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Eureka%20Forbes%20Kordfree%20K20%20Supersilent%20Vacuum%20Cleaner.jpg" },
    { "name": "Eureka Forbes Smartclean Auto Bin Turbo Robotic Vacuum Cleaner.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Eureka%20Forbes%20Smartclean%20Auto%20Bin%20Turbo%20Robotic%20Vacuum%20Cleaner.jpg" },
    { "name": "Lifelong LLGS18 Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Lifelong%20LLGS18%20Gas%20Stove.jpg" },
    { "name": "Lifelong LLGS26 Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Lifelong%20LLGS26%20Gas%20Stove.jpg" },
    { "name": "Lifelong LLGS26 Gas Stove2.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Lifelong%20LLGS26%20Gas%20Stove2.jpg" },
    { "name": "Lifelong LLGS30 Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Lifelong%20LLGS30%20Gas%20Stove.jpg" },
    { "name": "Lifelong LLGS45 Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Lifelong%20LLGS45%20Gas%20Stove.jpg" },
    { "name": "Philips 5000 Series Bagless Vacuum Cleaner.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Philips%205000%20Series%20Bagless%20Vacuum%20Cleaner.jpg" },
    { "name": "Philips MiniVac Handheld Vacuum Cleaner.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Philips%20MiniVac%20Handheld%20Vacuum%20Cleaner.jpg" },
    { "name": "Philips PowerPro Compact Bagless Vacuum Cleaner.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Philips%20PowerPro%20Compact%20Bagless%20Vacuum%20Cleaner.jpg" },
    { "name": "Philips SpeedPro Cordless Stick Vacuum Cleaner.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Philips%20SpeedPro%20Cordless%20Stick%20Vacuum%20Cleaner.jpg" },
    { "name": "Pigeon Blackline Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Pigeon%20Blackline%20Gas%20Stove.jpg" },
    { "name": "Pigeon Favourite 2 Burner Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Pigeon%20Favourite%202%20Burner%20Gas%20Stove.jpg" },
    { "name": "Pigeon Favourite 3 Burner Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Pigeon%20Favourite%203%20Burner%20Gas%20Stove.jpg" },
    { "name": "Pigeon Favourite Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Pigeon%20Favourite%20Gas%20Stove.jpg" },
    { "name": "Pigeon Favourite Plus Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Pigeon%20Favourite%20Plus%20Gas%20Stove.jpg" },
    { "name": "Pigeon Favourite Plus Gas Stove2.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Pigeon%20Favourite%20Plus%20Gas%20Stove2.jpg" },
    { "name": "Prestige Hobtop Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Prestige%20Hobtop%20Gas%20Stove.jpg" },
    { "name": "Prestige Marvel Plus Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Prestige%20Marvel%20Plus%20Gas%20Stove.jpg" },
    { "name": "Prestige Premia Gas Stove.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Vacuum%20cleaners/Prestige%20Premia%20Gas%20Stove.jpg" }
  ],
  "Washing Machine": [
    { "name": "Bosch 10 kg Front Load Washing Machine.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Bosch%2010%20kg%20Front%20Load%20Washing%20Machine.webp" },
    { "name": "Bosch 6.5 Kg Front Load Washing Machine.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Bosch%206.5%20Kg%20Front%20Load%20Washing%20Machine.webp" },
    { "name": "Bosch Series 2 7.5 kg Top Load Washing Machine.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Bosch%20Series%202%207.5%20kg%20Top%20Load%20Washing%20Machine.webp" },
    { "name": "Godrej 7 kg 5 Star AI Powered Fabrisafe Steel Drum Magic Lin", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Godrej%207%20kg%205%20Star%20AI%20Powered%20Fabrisafe%20Steel%20Drum%20Magic%20Lin" },
    { "name": "Godrej 7 kg 5 Star WTEON VLVT70 5.0 FDTN MTBK.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Godrej%207%20kg%205%20Star%20WTEON%20VLVT70%205.0%20FDTN%20MTBK.webp" },
    { "name": "Godrej Edge Ultima Wsedge ULT 80 5.0 DB2M MIGR.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Godrej%20Edge%20Ultima%20Wsedge%20ULT%2080%205.0%20DB2M%20MIGR.webp" },
    { "name": "Godrej WTEON ADR+ 70 5.0 FDUN GPGR.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Godrej%20WTEON%20ADR+%2070%205.0%20FDUN%20GPGR.webp" },
    { "name": "Godrej WTEON VAL 70 5.0 FDUN MTBK 7 kg.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Godrej%20WTEON%20VAL%2070%205.0%20FDUN%20MTBK%207%20kg.webp" },
    { "name": "Haier 8 kg Fully Automatic Front Load Washing Machine", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Haier%208%20kg%20Fully%20Automatic%20Front%20Load%20Washing%20Machine" },
    { "name": "Haier 9 kg 5 Star Fully Automatic Top Load Washing Machine", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Haier%209%20kg%205%20Star%20Fully%20Automatic%20Top%20Load%20Washing%20Machine" },
    { "name": "IFB DeepClean 8 kg Top Load Washing Machine with Power Steam.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/IFB%20DeepClean%208%20kg%20Top%20Load%20Washing%20Machine%20with%20Power%20Steam.webp" },
    { "name": "IFB Senator SXN 8014 8 kg 5 Star AI", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/IFB%20Senator%20SXN%208014%208%20kg%205%20Star%20AI" },
    { "name": "IFB TL801MG1 8 kg 5 Star Top Load Washing Machine.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/IFB%20TL801MG1%208%20kg%205%20Star%20Top%20Load%20Washing%20Machine.webp" },
    { "name": "LG 8 kg 5 Star Smart Inverter Top Load.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/LG%208%20kg%205%20Star%20Smart%20Inverter%20Top%20Load.webp" },
    { "name": "LG FHB1207Z2M.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/LG%20FHB1207Z2M.webp" },
    { "name": "LG T80KMOB1Z.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/LG%20T80KMOB1Z.webp" },
    { "name": "Samsung 8 kg Fully Automatic Top Load Washing Machine.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Samsung%208%20kg%20Fully%20Automatic%20Top%20Load%20Washing%20Machine.jpg" },
    { "name": "Whirlpool 7 kg 5 Star Royal Fully-Automatic Top Loading Washing Machine.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Whirlpool%207%20kg%205%20Star%20Royal%20Fully-Automatic%20Top%20Loading%20Washing%20Machine.webp" },
    { "name": "Whirlpool 8.5 kg 5 Star Power Dry Technology Semi Automatic Washing Machine", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Whirlpool%208.5%20kg%205%20Star%20Power%20Dry%20Technology%20Semi%20Automatic%20Washing%20Machine" },
    { "name": "Whirlpool 8.5 Kg Fully Automatic Top Load Washing Machine", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Whirlpool%208.5%20Kg%20Fully%20Automatic%20Top%20Load%20Washing%20Machine" },
    { "name": "Whirlpool 8.5 Kg Semi Automatic Top Load Washing Machine.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Whirlpool%208.5%20Kg%20Semi%20Automatic%20Top%20Load%20Washing%20Machine.webp" },
    { "name": "Whirlpool 9 kg 5 Star Magic CLEAN BW PRO Heater Fully Automatic Top Load Washing Machine.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Whirlpool%209%20kg%205%20Star%20Magic%20CLEAN%20BW%20PRO%20Heater%20Fully%20Automatic%20Top%20Load%20Washing%20Machine.webp" },
    { "name": "Whirlpool Smart Choice 9 Kg Steam Wash Technology 5 Star Inverter Front Load Fully Automatic Washing Machine", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Washing%20Machine/Whirlpool%20Smart%20Choice%209%20Kg%20Steam%20Wash%20Technology%205%20Star%20Inverter%20Front%20Load%20Fully%20Automatic%20Washing%20Machine" }
  ],
  "Iron Boxes": [
    { "name": "Philips EasySpeed Plus Steam iron GC2147.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Philips%20EasySpeed%20Plus%20Steam%20iron%20GC2147.jpg" },
    { "name": "Philips EasySpeed Steam iron GC2040.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Philips%20EasySpeed%20Steam%20iron%20GC2040.jpg" },
    { "name": "Philips Super Heavy Duty Dry iron GC181.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Philips%20Super%20Heavy%20Duty%20Dry%20iron%20GC181.jpg" },
    { "name": "Usha Electric Iron Aurora.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Usha%20Electric%20Iron%20Aurora.jpg" },
    { "name": "Usha Electric Iron EI 3302 Gold.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Usha%20Electric%20Iron%20EI%203302%20Gold.jpg" },
    { "name": "Usha_Electric_Iron_EI_3710_Heavy_Weight_Iron.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Usha_Electric_Iron_EI_3710_Heavy_Weight_Iron.jpg" },
    { "name": "Bajaj DX 16.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Bajaj%20DX%2016.jpg" },
    { "name": "Bajaj DX 2.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Bajaj%20DX%202.jpg" },
    { "name": "Bajaj DX 7 Neo.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Bajaj%20DX%207%20Neo.jpg" },
    { "name": "Bajaj Herculo.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Bajaj%20Herculo.jpg" },
    { "name": "Bajaj Popular.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Bajaj%20Popular.jpg" },
    { "name": "Philips ClassicDry iron GC090.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Philips%20ClassicDry%20iron%20GC090.jpg" },
    { "name": "Philips Dry iron HI113.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Iron%20Boxes/Philips%20Dry%20iron%20HI113.jpg" }
  ],
  "Kadai Items": [
    { "name": "Wonderchef Bellagio Kadhai with Lid.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Kadai%20Items/Wonderchef%20Bellagio%20Kadhai%20with%20Lid.jpg" },
    { "name": "Wonderchef Forza 24 cm Cast-Iron Kadhai.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Kadai%20Items/Wonderchef%20Forza%2024%20cm%20Cast-Iron%20Kadhai.jpg" },
    { "name": "Wonderchef Nigella Tri-Ply Stainless Steel 24 cm Kadhai with Lid.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Kadai%20Items/Wonderchef%20Nigella%20Tri-Ply%20Stainless%20Steel%2024%20cm%20Kadhai%20with%20Lid.jpg" },
    { "name": "Wonderchef Royal Velvet Nonstick 24 cm Kadhai with Lid.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Kadai%20Items/Wonderchef%20Royal%20Velvet%20Nonstick%2024%20cm%20Kadhai%20with%20Lid.jpg" }
  ],
  "Laptops": [
    { "name": "14-inch MacBook Pro.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/14-inch%20MacBook%20Pro.webp" },
    { "name": "Acer Aspire Lite.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Acer%20Aspire%20Lite.webp" },
    { "name": "Acer Nitro V.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Acer%20Nitro%20V.webp" },
    { "name": "Acer Swift 14 AI.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Acer%20Swift%2014%20AI.webp" },
    { "name": "Apple MacBook Air.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Apple%20MacBook%20Air.webp" },
    { "name": "Apple MacBook Pro M4", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Apple%20MacBook%20Pro%20M4" },
    { "name": "Asus ROG Strix G16 AMD Ryzen 9 Gaming Laptop.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Asus%20ROG%20Strix%20G16%20AMD%20Ryzen%209%20Gaming%20Laptop.webp" },
    { "name": "ASUS Vivobook 16 M1607GA-MB029WS; Copilot+ PC.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/ASUS%20Vivobook%2016%20M1607GA-MB029WS;%20Copilot+%20PC.jpg" },
    { "name": "ASUS Vivobook S14 S3407CA-LY060WS.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/ASUS%20Vivobook%20S14%20S3407CA-LY060WS.jpg" },
    { "name": "ASUS Zenbook 14 UX3405CA-QL1691WS.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/ASUS%20Zenbook%2014%20UX3405CA-QL1691WS.webp" },
    { "name": "ASUS Zenbook Duo OLED UX8406.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/ASUS%20Zenbook%20Duo%20OLED%20UX8406.jpg" },
    { "name": "Dell Latitude 5455 Laptop.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Dell%20Latitude%205455%20Laptop.jpg" },
    { "name": "Dell Latitude 7455 Laptop.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Dell%20Latitude%207455%20Laptop.jpg" },
    { "name": "Dell New XPS 13 Laptop (2026).jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Dell%20New%20XPS%2013%20Laptop%20(2026).jpg" },
    { "name": "Dell New XPS 14 Laptop (2026).jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Dell%20New%20XPS%2014%20Laptop%20(2026).jpg" },
    { "name": "Dell XPS 16 Laptop (2026).jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Dell%20XPS%2016%20Laptop%20(2026).jpg" },
    { "name": "HP OmniBook 3 35.6 cm Laptop 14-hy0030AU.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/HP%20OmniBook%203%2035.6%20cm%20Laptop%2014-hy0030AU.webp" },
    { "name": "HP OmniBook 3 Laptop 40.6 cm-bu0274TU.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/HP%20OmniBook%203%20Laptop%2040.6%20cm-bu0274TU.webp" },
    { "name": "HP OmniBook 5 Laptop Next Gen AI 14-hh0030TU.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/HP%20OmniBook%205%20Laptop%20Next%20Gen%20AI%2014-hh0030TU.webp" },
    { "name": "HP OmniBook 5 LaptopAI 14-kf0021TU.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/HP%20OmniBook%205%20LaptopAI%2014-kf0021TU.webp" },
    { "name": "HP_OmniBook_X_14_Laptop_AI_PC_Next_Gen_AI_PC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/HP_OmniBook_X_14_Laptop_AI_PC_Next_Gen_AI_PC.webp" },
    { "name": "Lenovo ThinkPad E14 Gen 7.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Lenovo%20ThinkPad%20E14%20Gen%207.webp" },
    { "name": "Lenovo ThinkPad T14 Gen 6.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Lenovo%20ThinkPad%20T14%20Gen%206.webp" },
    { "name": "Lenovo Yoga 7i 2-in-1 Gen 10.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Lenovo%20Yoga%207i%202-in-1%20Gen%2010.webp" },
    { "name": "Lenovo Yoga Slim 7 Gen 10.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Lenovo%20Yoga%20Slim%207%20Gen%2010.webp" },
    { "name": "Lenovo Yoga Slim 7i AURA EDITION Gen 10.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Lenovo%20Yoga%20Slim%207i%20AURA%20EDITION%20Gen%2010.webp" },
    { "name": "MSI Cyborg 15.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/MSI%20Cyborg%2015.webp" },
    { "name": "MSI Modern 14 H.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/MSI%20Modern%2014%20H.webp" },
    { "name": "MSI Prestige 16 AI Evo.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/MSI%20Prestige%2016%20AI%20Evo.webp" },
    { "name": "MSI Raider 18 HX.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/MSI%20Raider%2018%20HX.webp" },
    { "name": "Samsung Galaxy Book5 Pro.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Samsung%20Galaxy%20Book5%20Pro.jpg" },
    { "name": "Samsung Galaxy Book6 Pro.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Samsung%20Galaxy%20Book6%20Pro.jpg" },
    { "name": "Samsung Galaxy Book6.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Laptops/Samsung%20Galaxy%20Book6.jpg" }
  ],
  "Mobiles": [
    { "name": "Infinix GT 30 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Infinix%20GT%2030%205G.jpg" },
    { "name": "Infinix Hot 60i 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Infinix%20Hot%2060i%205G.jpg" },
    { "name": "Infinix Note 40 Pro 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Infinix%20Note%2040%20Pro%205G.jpg" },
    { "name": "Infinix Note 50s 5G+.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Infinix%20Note%2050s%205G+.jpg" },
    { "name": "iQOO Z10 Lite 5G.png", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/iQOO%20Z10%20Lite%205G.png" },
    { "name": "iQOO Z11 Lite 44W 5G.png", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/iQOO%20Z11%20Lite%2044W%205G.png" },
    { "name": "iQOO Z7 Pro 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/iQOO%20Z7%20Pro%205G.webp" },
    { "name": "iQOO Z9x 5G.png", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/iQOO%20Z9x%205G.png" },
    { "name": "Motorola G45 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Motorola%20G45%205G.webp" },
    { "name": "Motorola G84 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Motorola%20G84%205G.webp" },
    { "name": "Motorola Moto G06 Power.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Motorola%20Moto%20G06%20Power.webp" },
    { "name": "Motorola moto g37 power.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Motorola%20moto%20g37%20power.webp" },
    { "name": "Motorola moto g85 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Motorola%20moto%20g85%205G.jpg" },
    { "name": "OnePlus 12", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/OnePlus%2012" },
    { "name": "OnePlus 13 5G", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/OnePlus%2013%205G" },
    { "name": "OnePlus 13R 5G", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/OnePlus%2013R%205G" },
    { "name": "OnePlus 13s 5G", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/OnePlus%2013s%205G" },
    { "name": "OnePlus Nord CE5 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/OnePlus%20Nord%20CE5%205G.webp" },
    { "name": "OPPO A5x 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/OPPO%20A5x%205G.webp" },
    { "name": "OPPO A6s 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/OPPO%20A6s%205G.jpg" },
    { "name": "OPPO Find X9 Ultra.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/OPPO%20Find%20X9%20Ultra.webp" },
    { "name": "OPPO Find X9.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/OPPO%20Find%20X9.webp" },
    { "name": "OPPO K13x 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/OPPO%20K13x%205G.jpg" },
    { "name": "OPPO K14 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/OPPO%20K14%205G.jpg" },
    { "name": "POCO C85 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/POCO%20C85%205G.webp" },
    { "name": "POCO M7 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/POCO%20M7%205G.jpg" },
    { "name": "POCO M7 Plus 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/POCO%20M7%20Plus%205G.jpg" },
    { "name": "POCO X7 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/POCO%20X7%205G.jpg" },
    { "name": "realme NARZO 100 Lite 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/realme%20NARZO%20100%20Lite%205G.jpg" },
    { "name": "realme P4 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/realme%20P4%205G.jpg" },
    { "name": "realme P4 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/realme%20P4%205G.webp" },
    { "name": "realme P4 Lite 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/realme%20P4%20Lite%205G.jpg" },
    { "name": "realme P4x 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/realme%20P4x%205G.jpg" },
    { "name": "Redmi Note 15 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Redmi%20Note%2015%205G.webp" },
    { "name": "Redmi Note 15 Pro 5G", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Redmi%20Note%2015%20Pro%205G" },
    { "name": "Redmi Note 15 Pro+ 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Redmi%20Note%2015%20Pro+%205G.webp" },
    { "name": "Samsung Galaxy A37 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Samsung%20Galaxy%20A37%205G.webp" },
    { "name": "Samsung Galaxy A57 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Samsung%20Galaxy%20A57%205G.webp" },
    { "name": "Samsung Galaxy S24 Ultra 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Samsung%20Galaxy%20S24%20Ultra%205G.webp" },
    { "name": "Samsung Galaxy S25 Ultra 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Samsung%20Galaxy%20S25%20Ultra%205G.webp" },
    { "name": "Samsung Galaxy S26 5G", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Samsung%20Galaxy%20S26%205G" },
    { "name": "Samsung Galaxy S26 Plus 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Samsung%20Galaxy%20S26%20Plus%205G.webp" },
    { "name": "vivo T4 Lite 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/vivo%20T4%20Lite%205G.jpg" },
    { "name": "vivo T4x 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/vivo%20T4x%205G.jpg" },
    { "name": "vivo T5x 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/vivo%20T5x%205G.jpg" },
    { "name": "vivo Y11 5G.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/vivo%20Y11%205G.webp" },
    { "name": "vivo Y31 5G", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/vivo%20Y31%205G" },
    { "name": "vivo Y31 5G.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/vivo%20Y31%205G.jpg" },
    { "name": "Xiaomi 17", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Xiaomi%2017" },
    { "name": "Xiaomi 17 Ultra.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mobiles/Xiaomi%2017%20Ultra.webp" }
  ],
  "AC": [
    { "name": "Blue Star 1.5 Ton 3 Star Wifi Inverter Split AC.png", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Blue%20Star%201.5%20Ton%203%20Star%20Wifi%20Inverter%20Split%20AC.png" },
    { "name": "Blue Star 2026 Model Star Split Inverter With Wi-fi AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Blue%20Star%202026%20Model%20Star%20Split%20Inverter%20With%20Wi-fi%20AC.webp" },
    { "name": "Blue Star M Series 5 in 1 Convertible 3 Star Inverter Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Blue%20Star%20M%20Series%205%20in%201%20Convertible%203%20Star%20Inverter%20Split%20AC.webp" },
    { "name": "Daikin MTKL50XV16 White 1.5 Ton 3 Star Inverter Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Daikin%20MTKL50XV16%20White%201.5%20Ton%203%20Star%20Inverter%20Split%20AC.webp" },
    { "name": "Daikin MTKM50XV16 White 1.5 Ton 5 Star Inverter Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Daikin%20MTKM50XV16%20White%201.5%20Ton%205%20Star%20Inverter%20Split%20AC.webp" },
    { "name": "Daikin Premium 1.5 Ton 5 Star Inverter Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Daikin%20Premium%201.5%20Ton%205%20Star%20Inverter%20Split%20AC.webp" },
    { "name": "Hitachi Smart Choice 1.5 Ton 3 Star Inverter Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Hitachi%20Smart%20Choice%201.5%20Ton%203%20Star%20Inverter%20Split%20AC.webp" },
    { "name": "Hitachi Smart Choice 1.5 Ton 5 Star Inverter Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Hitachi%20Smart%20Choice%201.5%20Ton%205%20Star%20Inverter%20Split%20AC.webp" },
    { "name": "Hitachi STXL 1.5 Ton 3 Star Inverter Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Hitachi%20STXL%201.5%20Ton%203%20Star%20Inverter%20Split%20AC.webp" },
    { "name": "Hitachi YOSHI 1.5 Ton 5 Star Inverter Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Hitachi%20YOSHI%201.5%20Ton%205%20Star%20Inverter%20Split%20AC.webp" },
    { "name": "Hitachi YOSHI 5600WTXL Convertible 1.5 Ton 5 Star Inverter Split Smart AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Hitachi%20YOSHI%205600WTXL%20Convertible%201.5%20Ton%205%20Star%20Inverter%20Split%20Smart%20AC.webp" },
    { "name": "LG 1.5 Ton 3 Star Inverter Split Air Conditioner.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/LG%201.5%20Ton%203%20Star%20Inverter%20Split%20Air%20Conditioner.webp" },
    { "name": "LG 3 Star Split AC, Hot and Cold Dual Inverter.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/LG%203%20Star%20Split%20AC,%20Hot%20and%20Cold%20Dual%20Inverter.webp" },
    { "name": "LG 4 Star Split AC AI Convertible 6-in-1.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/LG%204%20Star%20Split%20AC%20AI%20Convertible%206-in-1.webp" },
    { "name": "LG 5 Star Split AC Gold Fin+ Dual Inverter Compressor.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/LG%205%20Star%20Split%20AC%20Gold%20Fin+%20Dual%20Inverter%20Compressor.webp" },
    { "name": "Panasonic 1.0 Ton 3 Star Hot & Cold Inverter Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Panasonic%201.0%20Ton%203%20Star%20Hot%20&%20Cold%20Inverter%20Split%20AC.webp" },
    { "name": "Panasonic 1.0 Ton 3 Star Premium WiFi Inverter Smart Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Panasonic%201.0%20Ton%203%20Star%20Premium%20WiFi%20Inverter%20Smart%20Split%20AC.webp" },
    { "name": "Panasonic 1.5 Ton 4 Star Premium WiFi Inverter Smart Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Panasonic%201.5%20Ton%204%20Star%20Premium%20WiFi%20Inverter%20Smart%20Split%20AC.webp" },
    { "name": "Panasonic 1.5 Ton 5 Star Premium WiFi Inverter Smart Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Panasonic%201.5%20Ton%205%20Star%20Premium%20WiFi%20Inverter%20Smart%20Split%20AC.webp" },
    { "name": "Panasonic 2.0 Ton 4 Star Premium WiFi Inverter Smart Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Panasonic%202.0%20Ton%204%20Star%20Premium%20WiFi%20Inverter%20Smart%20Split%20AC.webp" },
    { "name": "Samsung 1.5 Ton 3 Star WindFree AI Inverter Split AC AR60H18.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Samsung%201.5%20Ton%203%20Star%20WindFree%20AI%20Inverter%20Split%20AC%20AR60H18.webp" },
    { "name": "Samsung WindFree Inverter Split AC AR60F19D1ZW, 5.00 kW (1.5) 5 Star", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Samsung%20WindFree%20Inverter%20Split%20AC%20AR60F19D1ZW,%205.00%20kW%20(1.5)%205%20Star" },
    { "name": "Voltas 1.4 Ton 3 Star Split AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Voltas%201.4%20Ton%203%20Star%20Split%20AC.webp" },
    { "name": "Voltas 125INV VECTRA ZEN SILVER.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/AC/Voltas%20125INV%20VECTRA%20ZEN%20SILVER.webp" }
  ],
  "Blenders": [
    { "name": "Prestige 300 W Hand Blender (Silver).jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Blenders/Prestige%20300%20W%20Hand%20Blender%20(Silver).jpg" },
    { "name": "Prestige 500 Watts Breeze Juicer Mixer Grinder with 3 Jars.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Blenders/Prestige%20500%20Watts%20Breeze%20Juicer%20Mixer%20Grinder%20with%203%20Jars.jpg" },
    { "name": "Prestige Atlas 500 W Juicer Mixer Grinder.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Blenders/Prestige%20Atlas%20500%20W%20Juicer%20Mixer%20Grinder.jpg" },
    { "name": "Prestige PCJ 6.0 300 W Juicer (1 Jar, White).jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Blenders/Prestige%20PCJ%206.0%20300%20W%20Juicer%20(1%20Jar,%20White).jpg" },
    { "name": "Prestige PCJ 7.0 Stainless Steel Centrifugal Juicer 500 W (Silver, Black).jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Blenders/Prestige%20PCJ%207.0%20Stainless%20Steel%20Centrifugal%20Juicer%20500%20W%20(Silver,%20Black).jpg" },
    { "name": "Prestige PCJ 8.0 750W Centrifugal Juicer (Silver).jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Blenders/Prestige%20PCJ%208.0%20750W%20Centrifugal%20Juicer%20(Silver).jpg" },
    { "name": "Prestige PHB 5.0 200 W Hand Blender.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Blenders/Prestige%20PHB%205.0%20200%20W%20Hand%20Blender.jpg" },
    { "name": "Prestige PHB 6.0 200 W Hand Blender.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Blenders/Prestige%20PHB%206.0%20200%20W%20Hand%20Blender.jpg" },
    { "name": "Prestige PHM 2.0 Hand Blender 300 W with High Quality Stainless Steel Attachments.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Blenders/Prestige%20PHM%202.0%20Hand%20Blender%20300%20W%20with%20High%20Quality%20Stainless%20Steel%20Attachments.jpg" }
  ],
  "Chopper": [
    { "name": "Prestige PEC 4.0 Electric Vegetable & Fruit Chopper.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Chopper/Prestige%20PEC%204.0%20Electric%20Vegetable%20&%20Fruit%20Chopper.jpg" }
  ],
  "Coffee Maker": [
    { "name": "Prestige PCMD 2.0 Coffee Maker.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Coffee%20Maker/Prestige%20PCMD%202.0%20Coffee%20Maker.jpg" },
    { "name": "Prestige PCMD 4.0 Coffee Maker 800 W, 0.7L.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Coffee%20Maker/Prestige%20PCMD%204.0%20Coffee%20Maker%20800%20W,%200.7L.jpg" },
    { "name": "Prestige PCMD 5.0 Coffee Maker 800 W,1.2L.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Coffee%20Maker/Prestige%20PCMD%205.0%20Coffee%20Maker%20800%20W,1.2L.jpg" }
  ],
  "Dinner sets": [
    { "name": "Corelle Aquarello 16-Piece Dinnerware Set.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dinner%20sets/Corelle%20Aquarello%2016-Piece%20Dinnerware%20Set.jpg" },
    { "name": "Corelle Country Cottage 18-Piece Dinnerware Set.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dinner%20sets/Corelle%20Country%20Cottage%2018-Piece%20Dinnerware%20Set.jpg" },
    { "name": "Corelle Simple Lines 18-Piece Dinnerware Set.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dinner%20sets/Corelle%20Simple%20Lines%2018-Piece%20Dinnerware%20Set.jpg" },
    { "name": "Corelle Square Splendor 18-Piece Dinnerware Set.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dinner%20sets/Corelle%20Square%20Splendor%2018-Piece%20Dinnerware%20Set.jpg" },
    { "name": "Corelle Winter Frost White 38-Piece Dinnerware Set.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dinner%20sets/Corelle%20Winter%20Frost%20White%2038-Piece%20Dinnerware%20Set.jpg" }
  ],
  "Dosa pan": [
    { "name": "Prestige Cast Iron Scratch Resistant Round Base Dosa Tawa 30 cm.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Prestige%20Cast%20Iron%20Scratch%20Resistant%20Round%20Base%20Dosa%20Tawa%2030%20cm.webp" },
    { "name": "Prestige Non-stick Dosa Tawa 27.5cm.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Prestige%20Non-stick%20Dosa%20Tawa%2027.5cm.webp" },
    { "name": "Prestige Omega Deluxe Granite 3 Piece non-stick BYK cookware set (Aluminum).webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Prestige%20Omega%20Deluxe%20Granite%203%20Piece%20non-stick%20BYK%20cookware%20set%20(Aluminum).webp" },
    { "name": "Prestige Omega Deluxe Granite Aluminium Non-Stick 4 Pc Cookware Set.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Prestige%20Omega%20Deluxe%20Granite%20Aluminium%20Non-Stick%204%20Pc%20Cookware%20Set.webp" },
    { "name": "Prestige Platina Popular Stainless Steel Kadai With Glass Lid.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Prestige%20Platina%20Popular%20Stainless%20Steel%20Kadai%20With%20Glass%20Lid.jpg" },
    { "name": "Prestige Select Plus Omni Tawa 25 cm + Fry Pan 20 cm.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Prestige%20Select%20Plus%20Omni%20Tawa%2025%20cm%20+%20Fry%20Pan%2020%20cm.webp" },
    { "name": "Prestige Svachh Granite Non-Stick 3-Piece Set Cookware.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Prestige%20Svachh%20Granite%20Non-Stick%203-Piece%20Set%20Cookware.webp" },
    { "name": "Vinod Cast Iron Freya Dosa Tawa - 28 cm.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Vinod%20Cast%20Iron%20Freya%20Dosa%20Tawa%20-%2028%20cm.jpg" },
    { "name": "Vinod Di Casa Non Stick Dosa Tawa.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Vinod%20Di%20Casa%20Non%20Stick%20Dosa%20Tawa.jpg" },
    { "name": "Vinod Ferona Cast Iron Dosa Tawa - 27 cm.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Vinod%20Ferona%20Cast%20Iron%20Dosa%20Tawa%20-%2027%20cm.jpg" },
    { "name": "Vinod Hanos Non Stick Dosa Tawa (Induction Friendly).jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Vinod%20Hanos%20Non%20Stick%20Dosa%20Tawa%20(Induction%20Friendly).jpg" },
    { "name": "Vinod Zest Non Stick Dosa Tawa (Induction Friendly).jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Vinod%20Zest%20Non%20Stick%20Dosa%20Tawa%20(Induction%20Friendly).jpg" },
    { "name": "Wonderchef Bellagio Dosa Tawa.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Wonderchef%20Bellagio%20Dosa%20Tawa.jpg" },
    { "name": "Wonderchef Duralite Die-cast 28 cm Dosa Tawa.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Wonderchef%20Duralite%20Die-cast%2028%20cm%20Dosa%20Tawa.jpg" },
    { "name": "Wonderchef Ferro Light-weight Cast-iron Dosa Tawa.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Wonderchef%20Ferro%20Light-weight%20Cast-iron%20Dosa%20Tawa.jpg" },
    { "name": "Wonderchef Forza Cast-Iron 25 cm Dosa Tawa.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Wonderchef%20Forza%20Cast-Iron%2025%20cm%20Dosa%20Tawa.jpg" },
    { "name": "Wonderchef Granite 28cm Non-Stick Dosa Tawa.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Dosa%20pan/Wonderchef%20Granite%2028cm%20Non-Stick%20Dosa%20Tawa.jpg" }
  ],
  "Fridges": [
    { "name": "Bosch 243 L Frost Free Double Door Refrigerator", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Bosch%20243%20L%20Frost%20Free%20Double%20Door%20Refrigerator" },
    { "name": "Bosch 269 L Frost Free Double Door Refrigerator.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Bosch%20269%20L%20Frost%20Free%20Double%20Door%20Refrigerator.webp" },
    { "name": "Bosch 334 L Frost Free Double Door Refrigerator.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Bosch%20334%20L%20Frost%20Free%20Double%20Door%20Refrigerator.webp" },
    { "name": "Bosch KGN56LB42I 508 L Refrigerator", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Bosch%20KGN56LB42I%20508%20L%20Refrigerator" },
    { "name": "Croma 84 Litres 2 Star Direct Cool Single Door Refrigerator.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Croma%2084%20Litres%202%20Star%20Direct%20Cool%20Single%20Door%20Refrigerator.jpg" },
    { "name": "Godrej 238 L Frost Free Double Door 2 Star Refrigerator", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Godrej%20238%20L%20Frost%20Free%20Double%20Door%202%20Star%20Refrigerator" },
    { "name": "Godrej E Duo 237L 3 Star Direct Cool Single Door Refrigerator", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Godrej%20E%20Duo%20237L%203%20Star%20Direct%20Cool%20Single%20Door%20Refrigerator" },
    { "name": "Godrej Eon Crystal 272 L 2 Star Frost Free Double Door Refrigerator", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Godrej%20Eon%20Crystal%20272%20L%202%20Star%20Frost%20Free%20Double%20Door%20Refrigerator" },
    { "name": "Godrej Eon Inspire 330 L 2 Star Frost Free Refrigerator.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Godrej%20Eon%20Inspire%20330%20L%202%20Star%20Frost%20Free%20Refrigerator.webp" },
    { "name": "Godrej EON Velvet 646C RIT 600 Litres 3 Star Side By Side Refrigerator.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Godrej%20EON%20Velvet%20646C%20RIT%20600%20Litres%203%20Star%20Side%20By%20Side%20Refrigerator.webp" },
    { "name": "Haier 190L 3 Star Nickel Steel Single Door Refrigerator.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Haier%20190L%203%20Star%20Nickel%20Steel%20Single%20Door%20Refrigerator.jpg" },
    { "name": "Haier 190L 5 Star Nickel Steel Direct Cool Single Door Refrigerator, Inverter Compressor.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Haier%20190L%205%20Star%20Nickel%20Steel%20Direct%20Cool%20Single%20Door%20Refrigerator,%20Inverter%20Compressor.jpg" },
    { "name": "Haier 205 L 1 Star Marine Magnolia Single Door Refrigerator.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Haier%20205%20L%201%20Star%20Marine%20Magnolia%20Single%20Door%20Refrigerator.jpg" },
    { "name": "Haier 240 L 2 Star Moon Silver Double Door Refrigerator.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Haier%20240%20L%202%20Star%20Moon%20Silver%20Double%20Door%20Refrigerator.jpg" },
    { "name": "Haier 358L Ultramarine Steel Frost Free Refrigerator Display Panel.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Haier%20358L%20Ultramarine%20Steel%20Frost%20Free%20Refrigerator%20Display%20Panel.jpg" },
    { "name": "LG 655L Side By Side Refrigerator.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/LG%20655L%20Side%20By%20Side%20Refrigerator.webp" },
    { "name": "LG GLD2156ZHSM 201L Refrigerator.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/LG%20GLD2156ZHSM%20201L%20Refrigerator.webp" },
    { "name": "LG GLT2526WWOB 251L Refrigerator.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/LG%20GLT2526WWOB%20251L%20Refrigerator.webp" },
    { "name": "LG GV-B25FFGMB 610L French Door Refrigerator", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/LG%20GV-B25FFGMB%20610L%20French%20Door%20Refrigerator" },
    { "name": "Panasonic 309L 3 Star 6-Stage Smart Inverter Frost-Free Double Door Refrigerator.png", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Panasonic%20309L%203%20Star%206-Stage%20Smart%20Inverter%20Frost-Free%20Double%20Door%20Refrigerator.png" },
    { "name": "Panasonic 450L 2 Star Prime Convertible Refrigerator.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Panasonic%20450L%202%20Star%20Prime%20Convertible%20Refrigerator.jpg" },
    { "name": "Samsung 236 L Frost Free Double Door Refrigerator.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Samsung%20236%20L%20Frost%20Free%20Double%20Door%20Refrigerator.webp" },
    { "name": "Samsung 350 L Bespoke AI Refrigerator.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Samsung%20350%20L%20Bespoke%20AI%20Refrigerator.webp" },
    { "name": "Samsung 653 L Side by Side Refrigerator", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Samsung%20653%20L%20Side%20by%20Side%20Refrigerator" },
    { "name": "Whirlpool 215 L 3 Star Frost Free Double Door Refrigerator.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Whirlpool%20215%20L%203%20Star%20Frost%20Free%20Double%20Door%20Refrigerator.jpg" },
    { "name": "Whirlpool 235 L 2 Star Frost Free Double Door Refrigerator.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Whirlpool%20235%20L%202%20Star%20Frost%20Free%20Double%20Door%20Refrigerator.jpg" },
    { "name": "Whirlpool 265 L 3 Star Frost Free Double Door Refrigerator.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Whirlpool%20265%20L%203%20Star%20Frost%20Free%20Double%20Door%20Refrigerator.jpg" },
    { "name": "Whirlpool 340 L 3 Star Frost Free Double Door Refrigerator.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Fridges/Whirlpool%20340%20L%203%20Star%20Frost%20Free%20Double%20Door%20Refrigerator.jpg" }
  ],
  "Hot Boxes": [
    { "name": "Jaypee Glasserol Serving Casserole Twin Set.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Hot%20Boxes/Jaypee%20Glasserol%20Serving%20Casserole%20Twin%20Set.jpg" },
    { "name": "Milton Ernesto Casserole.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Hot%20Boxes/Milton%20Ernesto%20Casserole.webp" },
    { "name": "Milton Evoke Casserole.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Hot%20Boxes/Milton%20Evoke%20Casserole.jpg" },
    { "name": "Milton Flora Casserole", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Hot%20Boxes/Milton%20Flora%20Casserole" },
    { "name": "Milton Oyster Casserole.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Hot%20Boxes/Milton%20Oyster%20Casserole.jpg" },
    { "name": "Milton Thermoware Insulated Casserole Buffet II Hot Box.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Hot%20Boxes/Milton%20Thermoware%20Insulated%20Casserole%20Buffet%20II%20Hot%20Box.jpg" }
  ],
  "Whisky Glass": [
    { "name": "Ocean Sensation Rock", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Whisky%20Glass/Ocean%20Sensation%20Rock" }
  ],
  "Wine Glass": [
    { "name": "Ocean Classic Red Wine 6 pcs set.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Wine%20Glass/Ocean%20Classic%20Red%20Wine%206%20pcs%20set.jpg" },
    { "name": "Ocean Classic White Wine Set", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Wine%20Glass/Ocean%20Classic%20White%20Wine%20Set" },
    { "name": "Ocean Madison Red Wine Glass Set.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Wine%20Glass/Ocean%20Madison%20Red%20Wine%20Glass%20Set.jpg" },
    { "name": "Ocean Madison Red Wine Glass Set2.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Wine%20Glass/Ocean%20Madison%20Red%20Wine%20Glass%20Set2.jpg" },
    { "name": "Ocean Vino White Wine Glass.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Wine%20Glass/Ocean%20Vino%20White%20Wine%20Glass.jpg" }
  ],
  "Trimmers": [
    { "name": "Philips MG7922 13-in-1 Multi Grooming Kit.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Philips MG7922 13-in-1 Multi Grooming Kit.webp" },
    { "name": "Panasonic ER307WS24B Corded.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Panasonic ER307WS24B Corded.webp" },
    { "name": "Philips Multigroom Series 3000 8-in-1.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Philips Multigroom Series 3000 8-in-1.webp" },
    { "name": "Wahl Cordless Beard Trimmer with Ear.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Wahl Cordless Beard Trimmer with Ear.webp" },
    { "name": "Panasonic ER417K44B Nose & Ear Hair Trimmer.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Panasonic ER417K44B Nose & Ear Hair Trimmer.webp" },
    { "name": "Philips All-in-One Trimmer MG7920.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Philips All-in-One Trimmer MG7920.webp" },
    { "name": "Philips OneBlade Gen Z Beard Trimmer & Styler", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Philips OneBlade Gen Z Beard Trimmer & Styler" },
    { "name": "Wahl Groomsman Battery Trimmer.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Wahl Groomsman Battery Trimmer.webp" },
    { "name": "Wahl All-in-One Rechargeable Beard Trimmer 9854-600B.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Wahl All-in-One Rechargeable Beard Trimmer 9854-600B.webp" },
    { "name": "Philips 9-in-1 Men's Trimmer.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Philips 9-in-1 Men's Trimmer.webp" },
    { "name": "Wahl Zero Pro Trimmer.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Wahl Zero Pro Trimmer.webp" },
    { "name": "Wahl Mini Groomsman 3-in-1 Trimmer.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Trimmers/Wahl Mini Groomsman 3-in-1 Trimmer.webp" }
  ],
  "Speakers": [
    { "name": "boAt Stone 1200 Pro.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/boAt Stone 1200 Pro.webp" },
    { "name": "boAt Stone 358 Pro.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/boAt Stone 358 Pro.webp" },
    { "name": "boAt Stone Spinx Pro.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/boAt Stone Spinx Pro.webp" },
    { "name": "boAt Stone 350 Pro Plus.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/boAt Stone 350 Pro Plus.webp" },
    { "name": "boAt Stone 352 Pro.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/boAt Stone 352 Pro.webp" },
    { "name": "boAt Stone 620.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/boAt Stone 620.webp" },
    { "name": "Bose SoundLink Flex Bluetooth Speaker (2nd Gen).webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Bose SoundLink Flex Bluetooth Speaker (2nd Gen).webp" },
    { "name": "Bose SoundLink Home Bluetooth Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Bose SoundLink Home Bluetooth Speaker.webp" },
    { "name": "Bose SoundLink Plus Portable Bluetooth Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Bose SoundLink Plus Portable Bluetooth Speaker.webp" },
    { "name": "Bose SoundLink Micro Portable Speaker (2nd Gen).webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Bose SoundLink Micro Portable Speaker (2nd Gen).webp" },
    { "name": "JBL PartyBox Stage 320.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/JBL PartyBox Stage 320.webp" },
    { "name": "LG XBOOM XO2TBK Wireless Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/LG XBOOM XO2TBK Wireless Speaker.webp" },
    { "name": "Mivi Octave 3 Wireless Bluetooth Speaker.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Mivi Octave 3 Wireless Bluetooth Speaker.jpg" },
    { "name": "JBL Charge 6.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/JBL Charge 6.webp" },
    { "name": "JBL Flip 7", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/JBL Flip 7" },
    { "name": "JBL PartyBox 720.png", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/JBL PartyBox 720.png" },
    { "name": "LG XBOOM XL5S.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/LG XBOOM XL5S.webp" },
    { "name": "LG XBOOM RNC7 Party Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/LG XBOOM RNC7 Party Speaker.webp" },
    { "name": "LG XBOOM RNC5 Bluetooth Party Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/LG XBOOM RNC5 Bluetooth Party Speaker.webp" },
    { "name": "JBL PartyBox 710.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/JBL PartyBox 710.webp" },
    { "name": "Mivi Play Bluetooth Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Mivi Play Bluetooth Speaker.webp" },
    { "name": "Portronics Nova 40W Portable Bluetooth Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Portronics Nova 40W Portable Bluetooth Speaker.webp" },
    { "name": "Portronics Sono 10W Portable Bluetooth Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Portronics Sono 10W Portable Bluetooth Speaker.webp" },
    { "name": "Philips MMS5634 5.1 Bluetooth Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Philips MMS5634 5.1 Bluetooth Speaker.webp" },
    { "name": "Philips SPA9120B 2.0 Tower Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Philips SPA9120B 2.0 Tower Speaker.webp" },
    { "name": "Samsung Music Studio 5 70W WiFi-Bluetooth Wireless Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Samsung Music Studio 5 70W WiFi-Bluetooth Wireless Speaker.webp" },
    { "name": "Mivi Superbox Classic 120W Portable Bluetooth Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Mivi Superbox Classic 120W Portable Bluetooth Speaker.webp" },
    { "name": "Portronics SoundDrum P 20W Portable Bluetooth Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Portronics SoundDrum P 20W Portable Bluetooth Speaker.webp" },
    { "name": "Mivi Roam 2 Bluetooth Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Mivi Roam 2 Bluetooth Speaker.webp" },
    { "name": "Portronics Fynix Mini 20W Portable Bluetooth Speaker", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Portronics Fynix Mini 20W Portable Bluetooth Speaker" },
    { "name": "Zebronics Party Fyre 100 Portable Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Zebronics Party Fyre 100 Portable Speaker.webp" },
    { "name": "Sony SRS-XB100.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Sony SRS-XB100.webp" },
    { "name": "Zebronics Axon 150 Portable Wireless Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Zebronics Axon 150 Portable Wireless Speaker.webp" },
    { "name": "Zebronics Party Fyre 90 Portable Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Zebronics Party Fyre 90 Portable Speaker.webp" },
    { "name": "Sony ULT Field 1.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Sony ULT Field 1.webp" },
    { "name": "Sony ULT TOWER 9.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Sony ULT TOWER 9.webp" },
    { "name": "Sony SRS-XV800.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Sony SRS-XV800.webp" },
    { "name": "Samsung Sound Tower 160W Bluetooth Party Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Samsung Sound Tower 160W Bluetooth Party Speaker.webp" },
    { "name": "Sony SRS-XV500.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Sony SRS-XV500.webp" },
    { "name": "Sony ULT TOWER 9AC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Sony ULT TOWER 9AC.webp" },
    { "name": "Zebronics Studio R3 Portable Bluetooth Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Zebronics Studio R3 Portable Bluetooth Speaker.webp" },
    { "name": "Zebronics Thump 700 Party Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Zebronics Thump 700 Party Speaker.webp" },
    { "name": "Zebronics Prima Pro Wireless Bluetooth Speaker.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Speakers/Zebronics Prima Pro Wireless Bluetooth Speaker.webp" }
  ],
  "Airpods": [
    { "name": "boAt Airdopes 200 Plus.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/boAt Airdopes 200 Plus.webp" },
    { "name": "boAt Airdopes Alpha.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/boAt Airdopes Alpha.webp" },
    { "name": "boAt Airdopes 181 Pro.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/boAt Airdopes 181 Pro.webp" },
    { "name": "boAt Airdopes 161.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/boAt Airdopes 161.webp" },
    { "name": "JBL Live Flex 3.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/JBL Live Flex 3.webp" },
    { "name": "Apple AirPods 4.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Apple AirPods 4.webp" },
    { "name": "Apple AirPods 4 with Active Noise Cancellation.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Apple AirPods 4 with Active Noise Cancellation.webp" },
    { "name": "JBL Live Beam 4.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/JBL Live Beam 4.webp" },
    { "name": "JBL Live Beam 3.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/JBL Live Beam 3.webp" },
    { "name": "JBL Wave Beam 2.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/JBL Wave Beam 2.webp" },
    { "name": "Samsung Galaxy Buds4 Pro.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Samsung Galaxy Buds4 Pro.webp" },
    { "name": "Samsung Galaxy Buds3 FE.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Samsung Galaxy Buds3 FE.webp" },
    { "name": "Samsung Galaxy Buds3.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Samsung Galaxy Buds3.webp" },
    { "name": "Samsung Galaxy Buds4", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Samsung Galaxy Buds4" },
    { "name": "Sony WF-1000XM5.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Sony WF-1000XM5.webp" },
    { "name": "Sony WF-C710N.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Sony WF-C710N.webp" },
    { "name": "Sony INZONE Buds WF-G700N.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Airpods/Sony INZONE Buds WF-G700N.webp" }
  ],
  "Headphones": [
    { "name": "Bose QuietComfort Ultra Headphones.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Bose QuietComfort Ultra Headphones.webp" },
    { "name": "boAt Rockerz 650 Pro.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/boAt Rockerz 650 Pro.webp" },
    { "name": "boAt Rockerz 551 ANC Pro.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/boAt Rockerz 551 ANC Pro.webp" },
    { "name": "boAt Rockerz Plus 550.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/boAt Rockerz Plus 550.webp" },
    { "name": "boAt Rockerz Plus 550 ANC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/boAt Rockerz Plus 550 ANC.webp" },
    { "name": "Bose QuietComfort Ultra Bluetooth Headphones.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Bose QuietComfort Ultra Bluetooth Headphones.webp" },
    { "name": "boAt Rockerz Plus 450 ANC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/boAt Rockerz Plus 450 ANC.webp" },
    { "name": "Bose QuietComfort 45.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Bose QuietComfort 45.webp" },
    { "name": "boAt Rockerz 512 ANC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/boAt Rockerz 512 ANC.webp" },
    { "name": "Bose QuietComfort Headphones.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Bose QuietComfort Headphones.webp" },
    { "name": "JBL Tune 770NC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/JBL Tune 770NC.webp" },
    { "name": "JBL Tour One M3.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/JBL Tour One M3.webp" },
    { "name": "JBL Tune 510BT.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/JBL Tune 510BT.webp" },
    { "name": "JBL Tune 720BT.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/JBL Tune 720BT.webp" },
    { "name": "Sony WH-1000XM6.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Sony WH-1000XM6.webp" },
    { "name": "JBL Live 770NC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/JBL Live 770NC.webp" },
    { "name": "Sony WH-1000XM5.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Sony WH-1000XM5.webp" },
    { "name": "JBL Tune 780NC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/JBL Tune 780NC.webp" },
    { "name": "Sony WH-CH520", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Sony WH-CH520" },
    { "name": "Sony ULT Wear.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Sony ULT Wear.webp" },
    { "name": "Sony WH-CH720N.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Headphones/Sony WH-CH720N.webp" }
  ],
  "Water Purifiers": [
    { "name": "A. O. Smith ProPlanet P3.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/A. O. Smith ProPlanet P3.webp" },
    { "name": "Aquaguard Aspire Blaze Hot 2X RO+UV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Aquaguard Aspire Blaze Hot 2X RO+UV.webp" },
    { "name": "A. O. Smith Z1.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/A. O. Smith Z1.webp" },
    { "name": "A. O. Smith ProPlanet P4.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/A. O. Smith ProPlanet P4.webp" },
    { "name": "Aquaguard Enrich Marvel RO+UV+UF+CU+ALK+2X.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Aquaguard Enrich Marvel RO+UV+UF+CU+ALK+2X.webp" },
    { "name": "A. O. Smith Z2+.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/A. O. Smith Z2+.webp" },
    { "name": "A. O. Smith ProPlanet P5.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/A. O. Smith ProPlanet P5.webp" },
    { "name": "Aquaguard Sure Delight 2X Aquasaver RO+UV+UF+MC.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Aquaguard Sure Delight 2X Aquasaver RO+UV+UF+MC.webp" },
    { "name": "Aquaguard Ritz Pro RO+UV+Copper.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Aquaguard Ritz Pro RO+UV+Copper.webp" },
    { "name": "A. O. Smith ProPlanet P6.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/A. O. Smith ProPlanet P6.webp" },
    { "name": "Aquaguard Sure Delight 2X RO+UV.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Aquaguard Sure Delight 2X RO+UV.webp" },
    { "name": "KENT Supreme Plus Neo RO Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/KENT Supreme Plus Neo RO Water Purifier.webp" },
    { "name": "KENT Grand Plus RO Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/KENT Grand Plus RO Water Purifier.webp" },
    { "name": "KENT Supreme Plus RO Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/KENT Supreme Plus RO Water Purifier.webp" },
    { "name": "Pureit Revito Prime 8L RO Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Pureit Revito Prime 8L RO Water Purifier.webp" },
    { "name": "Havells FAB NEO Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Havells FAB NEO Water Purifier.webp" },
    { "name": "Havells Albus RO+UF Water Purifier", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Havells Albus RO+UF Water Purifier" },
    { "name": "Pureit Eco Water Saver RO+UV+MF+Mineral Water Purifier.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Pureit Eco Water Saver RO+UV+MF+Mineral Water Purifier.jpg" },
    { "name": "Native by Urban Company M1 Copper Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Native by Urban Company M1 Copper Water Purifier.webp" },
    { "name": "Havells FAB PRO Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Havells FAB PRO Water Purifier.webp" },
    { "name": "Pureit Vital Pro Mineral RO+MF+UV Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Pureit Vital Pro Mineral RO+MF+UV Water Purifier.webp" },
    { "name": "Pureit Vital Max RO+UV+MP Water Purifier.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Pureit Vital Max RO+UV+MP Water Purifier.jpg" },
    { "name": "Urban Company Native M2 Water Purifier", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Urban Company Native M2 Water Purifier" },
    { "name": "V-Guard Aurina 2X RO UV UF Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/V-Guard Aurina 2X RO UV UF Water Purifier.webp" },
    { "name": "Urban Company Native M1 Pro Water Purifier.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Urban Company Native M1 Pro Water Purifier.jpg" },
    { "name": "Pureit Vital Max 7L RO + UV + MP Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Pureit Vital Max 7L RO + UV + MP Water Purifier.webp" },
    { "name": "Urban Company Native M3 Pro.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Urban Company Native M3 Pro.webp" },
    { "name": "V-Guard Rejive 2X RO UF Alkaline Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/V-Guard Rejive 2X RO UF Alkaline Water Purifier.webp" },
    { "name": "V-Guard RequPro True High Recovery RO UV UF Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/V-Guard RequPro True High Recovery RO UV UF Water Purifier.webp" },
    { "name": "Urban Company Native M0 RO Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/Urban Company Native M0 RO Water Purifier.webp" },
    { "name": "V-Guard Zenora 2X RO UV UF Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/V-Guard Zenora 2X RO UV UF Water Purifier.webp" },
    { "name": "V-Guard Zenora RO UV MF Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/V-Guard Zenora RO UV MF Water Purifier.webp" },
    { "name": "V-Guard Zenora RO UF Water Purifier.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Water Purifiers/V-Guard Zenora RO UF Water Purifier.webp" }
  ],
  "Mixer Grinders": [
    { "name": "Bajaj Rex 500W 3 Jars Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bajaj Rex 500W 3 Jars Mixer Grinder.webp" },
    { "name": "Bajaj Military Series REX 750W 4 Jar Mixer Grinder.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bajaj Military Series REX 750W 4 Jar Mixer Grinder.jpg" },
    { "name": "Bosch Truemixx Pro 1000 W Mixer Grinder 4 Jar.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bosch Truemixx Pro 1000 W Mixer Grinder 4 Jar.webp" },
    { "name": "Butterfly Matchless 750W Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Butterfly Matchless 750W Mixer Grinder.webp" },
    { "name": "Butterfly Hero 500W Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Butterfly Hero 500W Mixer Grinder.webp" },
    { "name": "Bosch MG4413C4PI TrueMixx 750 W.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bosch MG4413C4PI TrueMixx 750 W.webp" },
    { "name": "Bajaj Ninja Series QuartzMax 750W Juicer Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bajaj Ninja Series QuartzMax 750W Juicer Mixer Grinder.webp" },
    { "name": "Bosch TrueMixx Pro MGM8842DIN 1000 W.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bosch TrueMixx Pro MGM8842DIN 1000 W.webp" },
    { "name": "Bajaj Military Series Glamore 1000W 4 Jar Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bajaj Military Series Glamore 1000W 4 Jar Mixer Grinder.webp" },
    { "name": "Bosch TrueMixx Pro 750 W Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Bosch TrueMixx Pro 750 W Mixer Grinder.webp" },
    { "name": "Havells Hexo Punch 900 W Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Havells Hexo Punch 900 W Mixer Grinder.webp" },
    { "name": "Butterfly Stallion 750 Mixer Grinder 4 Jars.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Butterfly Stallion 750 Mixer Grinder 4 Jars.webp" },
    { "name": "Panasonic MX-AC220 550 W 2 Jars Super Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Panasonic MX-AC220 550 W 2 Jars Super Mixer Grinder.webp" },
    { "name": "Butterfly Xeno 750W Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Butterfly Xeno 750W Mixer Grinder.webp" },
    { "name": "Havells Hexo 1100 W Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Havells Hexo 1100 W Mixer Grinder.webp" },
    { "name": "Panasonic MX-AC310 550 W Mixer Grinder 3 Jars.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Panasonic MX-AC310 550 W Mixer Grinder 3 Jars.webp" },
    { "name": "Havells Hydro Plus 1000 W 3 Jar Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Havells Hydro Plus 1000 W 3 Jar Mixer Grinder.webp" },
    { "name": "Havells Stilus XL 500 Watts Juicer Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Havells Stilus XL 500 Watts Juicer Mixer Grinder.webp" },
    { "name": "Butterfly Xeno Pro 750W 4 Jars.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Butterfly Xeno Pro 750W 4 Jars.webp" },
    { "name": "Havells Hexo Plus 1100W 4 Jar Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Havells Hexo Plus 1100W 4 Jar Mixer Grinder.webp" },
    { "name": "Preethi Boltz Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Preethi Boltz Mixer Grinder.webp" },
    { "name": "Philips Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Philips Mixer Grinder.webp" },
    { "name": "Preethi Zion Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Preethi Zion Mixer Grinder.webp" },
    { "name": "Philips 750 W Mixer Grinder", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Philips 750 W Mixer Grinder" },
    { "name": "Panasonic MX-AC560 Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Panasonic MX-AC560 Mixer Grinder.webp" },
    { "name": "Philips Viva Collection Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Philips Viva Collection Mixer Grinder.webp" },
    { "name": "Preethi Diamond Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Preethi Diamond Mixer Grinder.webp" },
    { "name": "Philips 750W Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Philips 750W Mixer Grinder.webp" },
    { "name": "Philips Mixer Grinder, 750W Turbo Motor 4 Jars", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Philips Mixer Grinder, 750W Turbo Motor 4 Jars" },
    { "name": "Panasonic MX-AV325 600 Watt 3 Jars Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Panasonic MX-AV325 600 Watt 3 Jars Mixer Grinder.webp" },
    { "name": "Prestige Apex 500W Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Prestige Apex 500W Mixer Grinder.webp" },
    { "name": "Sujata Powermatic Maxima 900W Juicer Mixer Grinder.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Sujata Powermatic Maxima 900W Juicer Mixer Grinder.jpg" },
    { "name": "Prestige Endura 1000W Mixer Grinder 6 Jars.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Prestige Endura 1000W Mixer Grinder 6 Jars.webp" },
    { "name": "Prestige Endura 1000W Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Prestige Endura 1000W Mixer Grinder.webp" },
    { "name": "Sujata Powermatic Plus 900 Watts Juicer Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Sujata Powermatic Plus 900 Watts Juicer Mixer Grinder.webp" },
    { "name": "Sujata Dynamix 900 W Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Sujata Dynamix 900 W Mixer Grinder.webp" },
    { "name": "Preethi Zodiac Mixer Grinder.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Preethi Zodiac Mixer Grinder.webp" },
    { "name": "Preethi Zodiac Glitter Mixer Grinder + Food Processor.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Mixer Grinders/Preethi Zodiac Glitter Mixer Grinder + Food Processor.webp" }
  ],
  "Microwave": [
    { "name": "Godrej Microwave Oven GMS 22A.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Godrej Microwave Oven GMS 22A.jpg" },
    { "name": "Godrej 20 L Solo Microwave Oven GMX 20SA2.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Godrej 20 L Solo Microwave Oven GMX 20SA2.webp" },
    { "name": "IFB 20 L Solo Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/IFB 20 L Solo Microwave Oven.webp" },
    { "name": "IFB 25 L Convection Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/IFB 25 L Convection Microwave Oven.webp" },
    { "name": "Godrej 20 L Solo Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Godrej 20 L Solo Microwave Oven.webp" },
    { "name": "IFB 30BRC3 30 L Convection Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/IFB 30BRC3 30 L Convection Microwave Oven.webp" },
    { "name": "IFB 23BC5 23 L Convection Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/IFB 23BC5 23 L Convection Microwave Oven.webp" },
    { "name": "Godrej 25 L Solo Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Godrej 25 L Solo Microwave Oven.webp" },
    { "name": "Godrej 23 L Convection Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Godrej 23 L Convection Microwave Oven.webp" },
    { "name": "IFB 30BRC4 30 L Rotisserie Convection Microwave Oven", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/IFB 30BRC4 30 L Rotisserie Convection Microwave Oven" },
    { "name": "Panasonic 23 Litres Convection Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Panasonic 23 Litres Convection Microwave Oven.webp" },
    { "name": "LG 32 L Convection Microwave Oven MC3286BLU.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/LG 32 L Convection Microwave Oven MC3286BLU.webp" },
    { "name": "Panasonic 20 L Solo Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Panasonic 20 L Solo Microwave Oven.webp" },
    { "name": "Magicook Pro 20L Convection Microwave.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Magicook Pro 20L Convection Microwave.jpg" },
    { "name": "LG MC2146BV 21 L Convection Microwave Oven.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/LG MC2146BV 21 L Convection Microwave Oven.jpg" },
    { "name": "Panasonic 25 Litres Solo Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Panasonic 25 Litres Solo Microwave Oven.webp" },
    { "name": "LG 32 L Convertible Microwave Oven with Air Fry Charcoal Lighting Heater.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/LG 32 L Convertible Microwave Oven with Air Fry Charcoal Lighting Heater.webp" },
    { "name": "LG 28 L Convection Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/LG 28 L Convection Microwave Oven.webp" },
    { "name": "LG 20 Ltrs Solo Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/LG 20 Ltrs Solo Microwave Oven.webp" },
    { "name": "Panasonic 20L Grill Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Panasonic 20L Grill Microwave Oven.webp" },
    { "name": "Samsung 23 L Solo Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Samsung 23 L Solo Microwave Oven.webp" },
    { "name": "Panasonic 27 L Convection Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Panasonic 27 L Convection Microwave Oven.webp" },
    { "name": "Samsung Grill Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Samsung Grill Microwave Oven.webp" },
    { "name": "Samsung 28 L Convection Microwave Oven with Curd Making.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Samsung 28 L Convection Microwave Oven with Curd Making.webp" },
    { "name": "Samsung 32 L Convection Microwave Oven.jpg", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Samsung 32 L Convection Microwave Oven.jpg" },
    { "name": "Whirlpool 30 L Convection Microwave Oven", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Whirlpool 30 L Convection Microwave Oven" },
    { "name": "Whirlpool 20 L Solo Microwave Oven (MAGICOOK PRO 20SE BLACK).webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Whirlpool 20 L Solo Microwave Oven (MAGICOOK PRO 20SE BLACK).webp" },
    { "name": "Whirlpool 25 L Convection Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Whirlpool 25 L Convection Microwave Oven.webp" },
    { "name": "Samsung 28 L Slim Fry Convection Microwave Oven.webp", "image": "https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Microwave/Samsung 28 L Slim Fry Convection Microwave Oven.webp" }
  ]
};

const KNOWN_BRANDS = [
  "Apple","Samsung","OnePlus","Sony","LG","Xiaomi","Redmi","REDMI",
  "realme","vivo","OPPO","iQOO","Infinix","Motorola","POCO","HONOR",
  "Dell","HP","Lenovo","Asus","ASUS","Acer","MSI","Hisense","TCL",
  "Bosch","Godrej","Haier","IFB","Whirlpool","Panasonic","Voltas",
  "Blue Star","Hitachi","Daikin","Philips","Prestige","Wonderchef",
  "Lifelong","Pigeon","Butterfly","Eureka Forbes","Usha","Bajaj",
  "Corelle","Vinod","Croma","Jaypee","Milton","Signoraware","Ocean"
];

function cleanName(raw) {
  return raw.replace(/\.(jpg|jpeg|png|webp|gif)$/i, '').replace(/_/g, ' ').replace(/\s+/g, ' ').trim();
}

function extractBrand(name) {
  for (const b of KNOWN_BRANDS) {
    if (new RegExp(`(^|\\b)${b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(\\b|$)`, 'i').test(name)) {
      if (b.toLowerCase() === 'asus') return 'ASUS';
      if (b.toLowerCase() === 'hp') return 'HP';
      if (b.toLowerCase() === 'lg') return 'LG';
      if (b.toLowerCase() === 'msi') return 'MSI';
      if (b.toLowerCase() === 'tcl') return 'TCL';
      if (b.toLowerCase() === 'ifb') return 'IFB';
      if (b.toLowerCase() === 'iqoo') return 'iQOO';
      if (b.toLowerCase() === 'redmi') return 'Redmi';
      return b;
    }
  }
  if (/MacBook/i.test(name)) return 'Apple';
  return 'Premium Brand';
}

const CATEGORY_SLUGS = {
  "Storage Container":"storage-container","Tabs":"tabs","Television":"television",
  "Vacuum cleaners":"vacuum-cleaners","Washing Machine":"washing-machine",
  "Iron Boxes":"iron-boxes","Kadai Items":"kadai-items","Laptops":"laptops",
  "Mobiles":"mobiles","AC":"ac","Blenders":"blenders","Chopper":"chopper",
  "Coffee Maker":"coffee-maker","Dinner sets":"dinner-sets","Dosa pan":"dosa-pan",
  "Fridges":"fridges","Hot Boxes":"hot-boxes","Whisky Glass":"whisky-glass",
  "Wine Glass":"wine-glass",
  "Trimmers":"trimmers",
  "Speakers":"speakers",
  "Airpods":"airpods",
  "Headphones":"headphones",
  "Water Purifiers":"water-purifiers",
  "Mixer Grinders":"mixer-grinders",
  "Microwave":"microwave"
};
const CAT_PREFIX = {
  "Storage Container":"sc","Tabs":"tab","Television":"tv","Vacuum cleaners":"vc",
  "Washing Machine":"wm","Iron Boxes":"ir","Kadai Items":"kd","Laptops":"lp",
  "Mobiles":"mb","AC":"ac","Blenders":"bl","Chopper":"ch","Coffee Maker":"cm",
  "Dinner sets":"ds","Dosa pan":"dp","Fridges":"fr","Hot Boxes":"hb",
  "Whisky Glass":"wg","Wine Glass":"wn",
  "Trimmers":"tr",
  "Speakers":"sp",
  "Airpods":"ai",
  "Headphones":"he",
  "Water Purifiers":"wa",
  "Mixer Grinders":"mi",
  "Microwave":"mi"
};

let allProducts = [];
let productsByCategory = {};
const seenImages = new Set();

for (const [catName, items] of Object.entries(RAW_INPUT)) {
  const slug = CATEGORY_SLUGS[catName] || catName.toLowerCase().replace(/\s+/g, '-');
  const prefix = CAT_PREFIX[catName] || 'pr';
  productsByCategory[slug] = [];
  items.forEach((item, idx) => {
    // Deduplicate by image URL
    if (seenImages.has(item.image)) return;
    seenImages.add(item.image);
    const clean = cleanName(item.name);
    const brand = extractBrand(clean);
    const id = `${prefix}-${String(idx + 1).padStart(3, '0')}`;
    const rating = +(4.1 + ((idx * 7) % 8) * 0.1).toFixed(1);
    const reviews = 45 + ((idx * 123) % 1800);
    const product = { id, name: clean, image: item.image, category: catName, categorySlug: slug, brand, rating, reviews, inStock: true };
    allProducts.push(product);
    productsByCategory[slug].push(product);
  });
}

console.log(`Generated ${allProducts.length} total products across ${Object.keys(productsByCategory).length} categories.`);
for (const [slug, prods] of Object.entries(productsByCategory)) {
  console.log(`  ${slug}: ${prods.length} products`);
}

// Build the JS file content
const code = `/* ============================================================
   MARUTHI ELECTRONICS — CENTRAL PRODUCT DATA STORE
   Auto-generated — ${allProducts.length} products across ${Object.keys(productsByCategory).length} categories
   ============================================================ */

export const ALL_PRODUCTS = ${JSON.stringify(allProducts, null, 2)};

export const PRODUCTS_BY_CATEGORY = ${JSON.stringify(productsByCategory, null, 2)};

/* ─── Top-Level Store Categories Map ─── */
export const CATEGORIES_MAP = {
  'mobiles': {
    id: 'mobiles', name: 'Mobiles', icon: '📱',
    subcategories: [
      { id: 'smartphones', name: 'Smartphones', icon: '📱', bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)', products: PRODUCTS_BY_CATEGORY['mobiles'] || [] },
      { id: 'tablets', name: 'Tablets & iPads', icon: '📱', bg: 'linear-gradient(135deg, #fdf2f8, #fce7f3)', products: PRODUCTS_BY_CATEGORY['tabs'] || [] }
    ],
    categoryBrands: ['Samsung', 'OnePlus', 'vivo', 'OPPO', 'realme', 'Xiaomi', 'Redmi', 'Motorola', 'iQOO', 'Infinix', 'POCO'],
  },
  'laptops': {
    id: 'laptops', name: 'Laptops & Tablets', icon: '💻',
    subcategories: [
      { id: 'laptops', name: 'All Laptops', icon: '💻', bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)', products: PRODUCTS_BY_CATEGORY['laptops'] || [] },
      { id: 'gaming-laptops', name: 'Gaming Laptops', icon: '🎮', bg: 'linear-gradient(135deg, #fef2f2, #fee2e2)', products: (PRODUCTS_BY_CATEGORY['laptops'] || []).filter(p => /gaming|nitro|raider|strix|legion|cyborg/i.test(p.name)) },
      { id: 'tablets', name: 'Tablets & iPads', icon: '📱', bg: 'linear-gradient(135deg, #faf5ff, #f3e8ff)', products: PRODUCTS_BY_CATEGORY['tabs'] || [] }
    ],
    categoryBrands: ['Apple', 'Dell', 'HP', 'Lenovo', 'ASUS', 'Acer', 'MSI', 'Samsung'],
  },
  'televisions': {
    id: 'televisions', name: 'Televisions', icon: '📺',
    subcategories: [
      { id: 'smart-tvs', name: 'Smart TVs', icon: '📺', bg: 'linear-gradient(135deg, #fef3c7, #fde68a)', products: PRODUCTS_BY_CATEGORY['television'] || [] },
      { id: 'oled-tvs', name: 'OLED & QLED TVs', icon: '✨', bg: 'linear-gradient(135deg, #fce7f3, #fbcfe8)', products: (PRODUCTS_BY_CATEGORY['television'] || []).filter(p => /oled|qled|mini led/i.test(p.name)) }
    ],
    categoryBrands: ['Sony', 'Samsung', 'LG', 'Xiaomi', 'OnePlus', 'TCL', 'Hisense'],
  },
  'home-appliances': {
    id: 'home-appliances', name: 'Home Appliances', icon: '🏠',
    subcategories: [
      { id: 'washing-machines', name: 'Washing Machines', icon: '🧺', bg: 'linear-gradient(135deg, #e0f2fe, #bae6fd)', products: PRODUCTS_BY_CATEGORY['washing-machine'] || [] },
      { id: 'refrigerators', name: 'Refrigerators', icon: '🧊', bg: 'linear-gradient(135deg, #dcfce7, #bbf7d0)', products: PRODUCTS_BY_CATEGORY['fridges'] || [] },
      { id: 'air-conditioners', name: 'Air Conditioners', icon: '❄️', bg: 'linear-gradient(135deg, #cffafe, #a5f3fc)', products: PRODUCTS_BY_CATEGORY['ac'] || [] },
      { id: 'iron-boxes', name: 'Iron Boxes', icon: '👔', bg: 'linear-gradient(135deg, #fce7f3, #fbcfe8)', products: PRODUCTS_BY_CATEGORY['iron-boxes'] || [] },
      { id: 'vacuum-cleaners', name: 'Vacuum Cleaners & Gas Stoves', icon: '🔥', bg: 'linear-gradient(135deg, #fff7ed, #fed7aa)', products: PRODUCTS_BY_CATEGORY['vacuum-cleaners'] || [] },
      { id: 'trimmers', name: 'Trimmers & Grooming', icon: '✂️', bg: 'linear-gradient(135deg, #fef9c3, #fde047)', products: PRODUCTS_BY_CATEGORY['trimmers'] || [] }
    ],
    categoryBrands: ['Bosch', 'LG', 'Samsung', 'Whirlpool', 'Godrej', 'Haier', 'IFB', 'Panasonic', 'Daikin', 'Hitachi', 'Voltas', 'Philips', 'Usha', 'Bajaj', 'Butterfly', 'Pigeon', 'Eureka Forbes', 'Lifelong', 'Prestige', 'Wahl', 'Braun'],
  },
  'kitchen-appliances': {
    id: 'kitchen-appliances', name: 'Kitchen & Cookware', icon: '🍳',
    subcategories: [
      { id: 'blenders', name: 'Blenders & Juicers', icon: '🌀', bg: 'linear-gradient(135deg, #ffe4e6, #fecdd3)', products: PRODUCTS_BY_CATEGORY['blenders'] || [] },
      { id: 'chopper', name: 'Choppers', icon: '🔪', bg: 'linear-gradient(135deg, #fef9c3, #fef08a)', products: PRODUCTS_BY_CATEGORY['chopper'] || [] },
      { id: 'coffee-maker', name: 'Coffee Makers', icon: '☕', bg: 'linear-gradient(135deg, #f5f5f4, #e7e5e4)', products: PRODUCTS_BY_CATEGORY['coffee-maker'] || [] },
      { id: 'dosa-pan', name: 'Dosa Tawas & Pans', icon: '🍳', bg: 'linear-gradient(135deg, #fef3c7, #fde68a)', products: PRODUCTS_BY_CATEGORY['dosa-pan'] || [] },
      { id: 'kadai-items', name: 'Kadai & Cookware', icon: '🍳', bg: 'linear-gradient(135deg, #fef9c3, #fde047)', products: PRODUCTS_BY_CATEGORY['kadai-items'] || [] },
      { id: 'storage-containers', name: 'Storage Containers', icon: '📦', bg: 'linear-gradient(135deg, #e0f2fe, #bae6fd)', products: PRODUCTS_BY_CATEGORY['storage-container'] || [] },
      { id: 'hot-boxes', name: 'Hot Boxes & Casseroles', icon: '🍲', bg: 'linear-gradient(135deg, #ffedd5, #fed7aa)', products: PRODUCTS_BY_CATEGORY['hot-boxes'] || [] },
      { id: 'dinner-sets', name: 'Dinner Sets', icon: '🍽️', bg: 'linear-gradient(135deg, #ede9fe, #ddd6fe)', products: PRODUCTS_BY_CATEGORY['dinner-sets'] || [] },
      { id: 'glassware', name: 'Glassware', icon: '🥂', bg: 'linear-gradient(135deg, #f0fdfa, #ccfbf1)', products: [...(PRODUCTS_BY_CATEGORY['whisky-glass'] || []), ...(PRODUCTS_BY_CATEGORY['wine-glass'] || [])] },
      { id: 'water-purifiers', name: 'Water Purifiers', icon: '💧', bg: 'linear-gradient(135deg, #e0f2fe, #bae6fd)', products: PRODUCTS_BY_CATEGORY['water-purifiers'] || [] },
      { id: 'mixer-grinder', name: 'Mixer Grinder', icon: '🌀', bg: 'linear-gradient(135deg, #fef3c7, #fde68a)', products: PRODUCTS_BY_CATEGORY['mixer-grinders'] || [] },
      { id: 'microwave-otg', name: 'Microwave & OTG', icon: '🔥', bg: 'linear-gradient(135deg, #ffedd5, #fed7aa)', products: PRODUCTS_BY_CATEGORY['microwave'] || [] }
    ],
    categoryBrands: ['Prestige', 'Wonderchef', 'Vinod', 'Corelle', 'Milton', 'Signoraware', 'Ocean', 'Jaypee'],
  },
  'audio-video': {
    id: 'audio-video', name: 'Audio & Video', icon: '🎧',
    subcategories: [
      { id: 'headphones', name: 'Headphones & Earbuds', icon: '🎧', bg: 'linear-gradient(135deg, #fce7f3, #fbcfe8)', products: [...(PRODUCTS_BY_CATEGORY['headphones'] || []), ...(PRODUCTS_BY_CATEGORY['airpods'] || [])] },
      { id: 'speakers', name: 'Speakers & Soundbars', icon: '🔈', bg: 'linear-gradient(135deg, #dcfce7, #bbf7d0)', products: PRODUCTS_BY_CATEGORY['speakers'] || [] }
    ],
    categoryBrands: ['Sony', 'JBL', 'boAt', 'Bose', 'Apple', 'Samsung'],
  },
  'furniture': {
    id: 'furniture', name: 'Furniture', icon: '🛋️',
    subcategories: [
      { id: 'all', name: 'All Furniture', icon: '🛋️', bg: 'linear-gradient(135deg, #fef3c7, #fde68a)', products: PRODUCTS_BY_CATEGORY['furniture'] || [] },
      { id: 'living-room', name: 'Living Room & Sofas', icon: '🛋️', bg: 'linear-gradient(135deg, #eff6ff, #dbeafe)', products: (PRODUCTS_BY_CATEGORY['furniture'] || []).filter(p => /sofa|recliner|couch|living/i.test(p.name)) },
      { id: 'bedroom', name: 'Beds & Wardrobes', icon: '🛏️', bg: 'linear-gradient(135deg, #fdf2f8, #fce7f3)', products: (PRODUCTS_BY_CATEGORY['furniture'] || []).filter(p => /bed|wardrobe|mattress/i.test(p.name)) },
      { id: 'office-furniture', name: 'Office & Study Chairs', icon: '🪑', bg: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', products: (PRODUCTS_BY_CATEGORY['furniture'] || []).filter(p => /chair|desk|office|study/i.test(p.name)) },
      { id: 'dining-tables', name: 'Dining Sets & Tables', icon: '🍽️', bg: 'linear-gradient(135deg, #fff7ed, #ffedd5)', products: (PRODUCTS_BY_CATEGORY['furniture'] || []).filter(p => /dining|table/i.test(p.name)) }
    ],
    categoryBrands: ['Godrej Interio', 'Wakefit', 'Sleepwell', 'Nilkamal', 'Durian', 'Damro'],
  },
  'personal-care': {
    id: 'personal-care', name: 'Personal Care (Trimmers)', icon: '✂️',
    subcategories: [
      { id: 'shavers', name: 'Shavers & Trimmers', icon: '✂️', bg: 'linear-gradient(135deg, #fef9c3, #fde047)', products: PRODUCTS_BY_CATEGORY['trimmers'] || [] }
    ],
    categoryBrands: ['Philips', 'Braun', 'Panasonic', 'Dyson', 'Havells', 'Beardo'],
  },
  // Direct slug access
  'ac': { id: 'ac', name: 'Air Conditioners', icon: '❄️', subcategories: [{ id: 'all', name: 'All ACs', icon: '❄️', bg: 'linear-gradient(135deg, #cffafe, #a5f3fc)', products: PRODUCTS_BY_CATEGORY['ac'] || [] }], categoryBrands: ['Daikin','LG','Samsung','Voltas','Hitachi','Panasonic','Blue Star'] },
  'fridges': { id: 'fridges', name: 'Refrigerators', icon: '🧊', subcategories: [{ id: 'all', name: 'All Refrigerators', icon: '🧊', bg: 'linear-gradient(135deg, #dcfce7, #bbf7d0)', products: PRODUCTS_BY_CATEGORY['fridges'] || [] }], categoryBrands: ['Bosch','Godrej','Haier','LG','Samsung','Whirlpool','Panasonic','Croma'] },
  'iron-boxes': { id: 'iron-boxes', name: 'Iron Boxes', icon: '👔', subcategories: [{ id: 'all', name: 'All Iron Boxes', icon: '👔', bg: 'linear-gradient(135deg, #fce7f3, #fbcfe8)', products: PRODUCTS_BY_CATEGORY['iron-boxes'] || [] }], categoryBrands: ['Philips','Usha','Bajaj'] },
  'washing-machine': { id: 'washing-machine', name: 'Washing Machines', icon: '🧺', subcategories: [{ id: 'all', name: 'All Washing Machines', icon: '🧺', bg: 'linear-gradient(135deg, #e0f2fe, #bae6fd)', products: PRODUCTS_BY_CATEGORY['washing-machine'] || [] }], categoryBrands: ['Bosch','Godrej','IFB','LG','Samsung','Whirlpool','Haier'] },
};

/* ─── Helper Functions ─── */

export function getAllProducts() { return ALL_PRODUCTS; }

export function getProductById(id) { return ALL_PRODUCTS.find(p => p.id === id); }

export function getProductsByCategory(categorySlug) {
  if (PRODUCTS_BY_CATEGORY[categorySlug]) return PRODUCTS_BY_CATEGORY[categorySlug];
  const cat = CATEGORIES_MAP[categorySlug];
  if (cat) return cat.subcategories.flatMap(s => s.products);
  return [];
}

export function getProductsByBrand(brandName) {
  return ALL_PRODUCTS.filter(p => p.brand.toLowerCase() === brandName.toLowerCase());
}

export function searchProducts(query) {
  if (!query || typeof query !== 'string' || !query.trim()) return [];
  const cleanQuery = query.toLowerCase().trim();
  const queryTokens = cleanQuery.split(/\\s+/).filter(Boolean);
  const scoredProducts = ALL_PRODUCTS.map(product => {
    let score = 0;
    const nameLower = product.name.toLowerCase();
    const brandLower = product.brand.toLowerCase();
    const catLower = product.category.toLowerCase();
    if (nameLower === cleanQuery) score += 100;
    if (nameLower.startsWith(cleanQuery)) score += 60;
    if (brandLower === cleanQuery) score += 50;
    if (catLower === cleanQuery) score += 40;
    if (nameLower.includes(cleanQuery)) score += 30;
    if (brandLower.includes(cleanQuery)) score += 25;
    if (catLower.includes(cleanQuery)) score += 20;
    let matchedTokens = 0;
    for (const token of queryTokens) {
      if (nameLower.includes(token)) { score += 15; matchedTokens++; }
      else if (brandLower.includes(token)) { score += 12; matchedTokens++; }
      else if (catLower.includes(token)) { score += 10; matchedTokens++; }
    }
    if (matchedTokens === queryTokens.length) score += 20;
    return { product, score };
  });
  return scoredProducts.filter(i => i.score > 0).sort((a, b) => b.score - a.score).map(i => i.product);
}

export function getHomeSectionProducts(categoryId, count = 6) {
  const cat = CATEGORIES_MAP[categoryId];
  if (!cat) return [];
  const all = cat.subcategories.flatMap(s => s.products);
  const seen = new Set();
  const unique = [];
  for (const p of all) {
    if (!seen.has(p.id)) { seen.add(p.id); unique.push(p); }
  }
  return unique.slice(0, count);
}
`;

const outputPath = path.resolve(__dirname, 'src/data/products.js');
fs.writeFileSync(outputPath, code, 'utf-8');
console.log('Wrote ' + code.length + ' bytes to ' + outputPath);
