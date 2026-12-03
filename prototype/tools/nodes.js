// The flavor map's content and where each thing wants to sit.
// [name, kind, parent, x, y, color?]  kind: C category, F family, f flavor, T texture group, t texture, X fault group, x fault
// parent is the name of the family, category or group it rolls up to. A trailing * on a name marks a house note (not on the SCA wheel).
// x right, y down, in rough cell units. The solver packs these into a hole-free honeycomb, keeping each as near its target as it can.
module.exports = [
// ---- Floral
["Floral","C",null,-1.5,-5.8],
["Flowers","F","Floral",-0.6,-6.6],   // the wheel's inner "Floral" family, renamed so it does not collide with the category
["Jasmine","f","Flowers",0.2,-7.4],["Rose","f","Flowers",0.8,-6.4],["Chamomile","f","Flowers",-1.8,-7.2],
["Lavender*","f","Flowers",-2.8,-6.6,"#a78bd0"],["Honeysuckle*","f","Flowers",-1.0,-4.8,"#f3c766"],
["Orange blossom*","f","Flowers",1.8,-7.2,"#f6b46a"],["Hibiscus*","f","Flowers",1.6,-5.6,"#d6336c"],["Bergamot*","f","Flowers",2.9,-7.0,"#c3cf4a"],
["Black tea","F","Floral",-2.8,-5.2],["Green tea*","f","Black tea",-3.8,-5.9,"#9bbf6a"],
// ---- Fruity
["Fruity","C",null,4.4,-3.4],
["Berry","F","Fruity",2.6,-5.0],["Raspberry","f","Berry",2.4,-6.0],["Strawberry","f","Berry",3.4,-5.9],["Blackberry","f","Berry",3.6,-4.6],["Blueberry","f","Berry",2.0,-4.0],
["Cranberry*","f","Berry",1.6,-4.9,"#c8102e"],["Blackcurrant*","f","Berry",3.0,-3.9,"#4b2a5a"],
["Citrus fruit","F","Fruity",5.6,-5.2],["Orange","f","Citrus fruit",4.2,-6.6],["Grapefruit","f","Citrus fruit",5.6,-6.4],["Lemon","f","Citrus fruit",6.6,-5.6],["Lime","f","Citrus fruit",6.8,-4.4],
["Other fruit","F","Fruity",5.0,-2.2],["Apple","f","Other fruit",6.6,-2.6],["Pear","f","Other fruit",6.2,-1.4],["Peach","f","Other fruit",4.2,-1.4],["Cherry","f","Other fruit",3.8,-3.0],
["Pomegranate","f","Other fruit",4.8,-4.2],["Grape","f","Other fruit",6.0,-0.2],["Pineapple","f","Other fruit",4.8,-0.4],["Coconut","f","Other fruit",2.8,-0.4],
["Apricot*","f","Other fruit",3.4,-2.2,"#f6a45c"],["Plum*","f","Other fruit",2.8,-2.9,"#7b3f6e"],["Mango*","f","Other fruit",3.8,-0.2,"#f9a825"],
["Papaya*","f","Other fruit",4.6,0.8,"#f58a4b"],["Melon*","f","Other fruit",5.7,-3.4,"#b9dd8a"],["Passionfruit*","f","Other fruit",5.5,0.6,"#e9b949"],
["Dried fruit","F","Fruity",1.8,-2.6],["Raisin","f","Dried fruit",1.0,-3.2],["Prune","f","Dried fruit",1.4,-1.8],["Fig*","f","Dried fruit",2.2,-1.6,"#7d4e6a"],["Date*","f","Dried fruit",0.6,-2.2,"#8a5a3c"],
// ---- Sour / Fermented
["Sour / Fermented","C",null,7.4,0.6],
["Sour","F","Sour / Fermented",8.0,-1.2],["Citric acid","f","Sour",7.8,-3.2],["Malic acid","f","Sour",7.6,-2.2],["Sour aromatics","f","Sour",8.8,-2.0],
["Acetic acid","f","Sour",8.8,-0.4],["Butyric acid","f","Sour",9.0,0.8],["Isovaleric acid","f","Sour",8.6,1.8],["Lactic*","f","Sour",9.4,-1.2,"#e9dfb6"],
["Alcohol / Fermented","F","Sour / Fermented",6.6,1.4],["Winey","f","Alcohol / Fermented",6.4,0.4],["Whiskey","f","Alcohol / Fermented",5.8,2.2],
["Fermented","f","Alcohol / Fermented",7.4,2.4],["Overripe","f","Alcohol / Fermented",5.6,1.2],
// ---- Sweet
["Sweet","C",null,-0.4,-1.0],
["Brown sugar","F","Sweet",-1.0,0.2],["Honey","f","Brown sugar",-0.8,-3.6],["Caramelized","f","Brown sugar",-1.8,-0.6],["Maple syrup","f","Brown sugar",-0.6,1.2],["Molasses","f","Brown sugar",0.4,0.6],
["Toffee*","f","Brown sugar",-2.2,0.6,"#c98a3c"],["Butterscotch*","f","Brown sugar",-1.6,1.4,"#e0a94a"],
["Vanilla","F","Sweet",-1.8,-2.0],["Vanillin","F","Sweet",-2.6,-1.4],["Overall sweet","F","Sweet",0.4,-1.6],["Sweet aromatics","F","Sweet",1.2,-0.6],
["Candy-like*","f","Sweet aromatics",0.5,-0.4,"#f59ac0"],["Marshmallow*","f","Vanilla",-1.2,-2.7,"#f4cfd8"],
// ---- Nutty / Cocoa
["Nutty / Cocoa","C",null,-4.2,-2.6],
["Cocoa","F","Nutty / Cocoa",-3.4,-1.6],["Chocolate","f","Cocoa",-2.8,-0.6],["Dark chocolate","f","Cocoa",-4.0,-0.6],["Milk chocolate*","f","Cocoa",-2.8,-2.5,"#8a5a44"],["Cocoa nibs*","f","Cocoa",-4.8,-1.4,"#5a3324"],
["Nutty","F","Nutty / Cocoa",-4.8,-3.8],["Hazelnut","f","Nutty",-3.8,-4.2],["Almond","f","Nutty",-4.4,-5.0],["Peanuts","f","Nutty",-5.8,-4.4],
["Walnut*","f","Nutty",-6.0,-3.2,"#8b6b4a"],["Pecan*","f","Nutty",-5.4,-2.5,"#9c6b3c"],["Cashew*","f","Nutty",-5.3,-5.4,"#e2c9a0"],["Praline*","f","Nutty",-3.4,-3.2,"#b98556"],
// ---- Spices
["Spices","C",null,-7.2,0.4],
["Brown spice","F","Spices",-6.2,-0.4],["Cinnamon","f","Brown spice",-5.2,-0.2],["Nutmeg","f","Brown spice",-6.6,-1.6],["Clove","f","Brown spice",-6.4,0.8],["Anise","f","Brown spice",-7.6,-1.0],
["Licorice*","f","Brown spice",-8.4,-0.4,"#33303a"],["Cardamom*","f","Brown spice",-7.4,-2.0,"#9aa86a"],["Allspice*","f","Brown spice",-5.6,0.8,"#8a4b3a"],["Ginger*","f","Brown spice",-8.0,0.8,"#d9b25f"],
["Pepper","F","Spices",-7.6,1.6],["Pungent","F","Spices",-8.4,1.8],
// ---- Roasted
["Roasted","C",null,-4.6,2.6],
["Cereal","F","Roasted",-2.6,2.6],["Malt","f","Cereal",-2.4,1.6],["Grain","f","Cereal",-1.8,3.4],["Bread*","f","Cereal",-3.2,3.6,"#d9b88a"],["Toast*","f","Cereal",-3.6,2.0,"#b98a52"],["Biscuit*","f","Cereal",-3.0,1.2,"#e2c58f"],
["Brown roast","f","Burnt",-4.4,1.0],["Pipe tobacco","F","Roasted",-6.0,2.2],["Tobacco","F","Roasted",-6.4,3.2],
["Burnt","F","Roasted",-5.2,4.0],["Smoky","f","Burnt",-6.2,4.6],["Ashy","f","Burnt",-4.4,4.8],["Acrid","f","Burnt",-5.4,5.4],
// ---- Roast and age faults (diagnoses, not flavors)
["Roast fault","X",null,-2.2,5.4],
["Baked","x","Roast fault",-1.6,4.4],["Underdeveloped","x","Roast fault",0.6,5.6],["Quakery","x","Roast fault",-0.4,5.0],
["Roasty","x","Roast fault",-3.2,5.2],["Scorched","x","Roast fault",-3.8,6.0],["Tipped","x","Roast fault",-2.8,6.2],
["Faded","x","Age",-1.2,6.0],["Baggy","x","Age",0.0,6.0],
["Potato","x","Green taint",3.0,7.8],["Over-fermented","x","Green taint",7.6,3.4],
// ---- Other
["Other","C",null,-2.6,7.2],
["Chemical","F","Other",-4.6,7.0],["Bitter","f","Chemical",-3.6,7.2],["Rubber","f","Chemical",-5.8,6.4],["Petroleum","f","Chemical",-6.2,7.2],
["Skunky","f","Chemical",-5.2,7.8],["Medicinal","f","Chemical",-4.2,8.0],["Salty","f","Chemical",-3.2,8.2],
["Papery / Musty","F","Other",-0.6,7.6],["Papery","f","Papery / Musty",-1.6,7.0],["Cardboard","f","Papery / Musty",-0.4,7.0],["Stale","f","Papery / Musty",-1.6,8.2],
["Woody","f","Papery / Musty",0.8,6.8],["Phenolic","f","Papery / Musty",-2.8,8.4],["Musty / dusty","f","Papery / Musty",0.6,7.8],["Musty / earthy","f","Papery / Musty",1.6,8.0],
["Moldy / damp","f","Papery / Musty",0.6,8.8],["Animalic","f","Papery / Musty",-0.6,8.8],["Meaty brothy","f","Papery / Musty",-1.8,9.0],
// ---- Green / Vegetative
["Green / Vegetative","C",null,3.4,5.6],
["Olive oil","F","Green / Vegetative",2.6,4.4],["Raw","F","Green / Vegetative",2.0,5.4],["Beany","F","Green / Vegetative",1.6,6.0],
["Greens","F","Green / Vegetative",4.2,6.2],  // the wheel's inner "Green/Vegetative" family
["Hay-like","f","Greens",2.2,6.8],["Peapod","f","Greens",3.2,6.8],["Vegetative","f","Greens",4.2,7.4],["Dark green","f","Greens",5.2,7.0],["Fresh","f","Greens",5.4,5.8],
["Herb-like","f","Greens",5.8,4.8],["Under-ripe","f","Greens",6.4,3.8],["Grassy*","f","Greens",4.6,5.0,"#7dbb4b"],["Mint*","f","Greens",6.6,5.6,"#5bbf9a"],
// ---- Mouthfeel (texture words; CVA's list plus house words)
["Mouthfeel","T",null,1.6,2.6],
["Smooth","T","Mouthfeel",0.8,2.0],["Syrupy","t","Smooth",0.0,1.8],["Silky","t","Smooth",0.4,3.0],["Velvety","t","Smooth",-0.6,2.8],["Creamy*","t","Smooth",1.2,1.2],
["Juicy*","t","Mouthfeel",2.6,1.2],["Oily","t","Mouthfeel",2.4,3.6],["Watery*","t","Mouthfeel",3.4,2.6],["Mouth-drying","t","Mouthfeel",3.6,3.6],["Metallic","t","Mouthfeel",3.0,4.4],
["Rough","T","Mouthfeel",1.4,4.0],["Gritty","t","Rough",0.6,4.2],["Chalky","t","Rough",1.8,4.8],["Sandy","t","Rough",0.9,4.9],
];
