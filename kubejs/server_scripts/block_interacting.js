ServerEvents.recipes(event => {

	event.custom({
		"type": "lychee:block_interacting",
		"item_in": {
			"tag": "forge:tools/axes"
		},
		"block_in": "kubejs:wallpaper1",
		"post": [
			{
				"type": "execute",
				"command": "playsound minecraft:item.axe.strip master @a ~ ~ ~ 1 1"
			},
			{
				"type": "execute",
				"command": "give @a[limit=1,sort=nearest] kubejs:wallpaper"
			},
			{
				"type": "place",
				"block": "kubejs:stripped_wallpaper"
			},
			{
				"type": "damage_item"
			}
		]
})

	event.custom({
		"type": "lychee:block_interacting",
		"item_in": {
			"item": "minecraft:brush"
		},
		"block_in": "kubejs:carpet",
		"post": [
			//this just needs to stay to prevent the regular brushing animation, idk why
		]
})


	event.custom({
		"type": "lychee:block_interacting",
		"item_in": {
			"item": "minecraft:sponge"
		},
		"block_in": "kubejs:soggy_carpet",
		"post": [
			{
				"type": "execute",
				"command": "particle minecraft:cloud ~ ~0.2 ~ 0.5 0.1 0.5 0.001 5 force",
				"hide": "true"
			},
			{
				"type": "execute",
				"command": "playsound minecraft:block.coral_block.place master @a ~ ~ ~ 1 0",
				"hide": "true"
			},
			{
				"type": "place",
				"block": "kubejs:carpet"
			},
			{
				"type": "execute",
				"command": "give @a[limit=1,sort=nearest] wet_sponge",
				"hide": "true"
			}
		]
})
/*
	event.custom({
		"type": "lychee:block_interacting",
		"item_in": {
			"item": "kubejs:carpet_dust"
		},
		"block_in": "kubejs:soggy_carpet",
		"post": [
			{
				"type": "execute",
				"command": "particle minecraft:cloud ~ ~0.2 ~ 0.5 0.1 0.5 0.001 5 force"
			},
			{
				"type": "execute",
				"command": "playsound minecraft:block.coral_block.place master @a ~ ~ ~ 1 0"
			},
			{
				"type": "execute",
				"command": "give @a[limit=1,sort=nearest] clay_ball"
			}
		]
})
*/
	event.custom({
		"type": "lychee:block_interacting",
		"item_in": {
			"item": "kubejs:cut_carpet"
		},
		"block_in": "kubejs:floor_tiles",
		"post": [
			{
				"type": "execute",
				"command": "playsound minecraft:block.wool.place master @a ~ ~ ~ 1 1",
				"hide": "true"
			},
			{
				"type": "execute",
				"command": "execute as @a[distance=..0.7] at @s run tp @s ~ ~0.1 ~",
				"hide": "true"
			},
			{
				"type": "place",
				"block": "kubejs:carpet"
			}
		]
})

event.custom({
	"type": "lychee:block_interacting",
	"item_in": {
		"item": "minecraft:wet_sponge"
	},
	"block_in": "kubejs:carpet",
	"post": [
		{
			"type": "execute",
			"command": "playsound minecraft:block.coral_block.place master @a ~ ~ ~ 1 0",
			"hide": "true"
		},
		{
			"type": "execute",
			"command": "fill ~1 ~ ~ ~-1 ~ ~ kubejs:soggy_carpet replace kubejs:carpet",
			"hide": "true"
		},
		{
			"type": "execute",
			"command": "fill ~ ~ ~1 ~ ~ ~-1 kubejs:soggy_carpet replace kubejs:carpet",
			"hide": "true"
		},
		{
			"type": "execute",
			"command": "particle minecraft:falling_water ~ ~0.1 ~ 1 0 1 0 100 force",
			"hide": "true"
		},
		{
			"type": "execute",
			"command": "give @a[limit=1,sort=nearest] sponge",
			"hide": "true"
		}
	]
})

	event.custom({
		"type": "lychee:block_clicking",
		"item_in": {
			"tag": "forge:tools/knives"
		},
		"block_in": "kubejs:carpet",
		"post": [
			{
				"type": "execute",
				"command": "function backrooms:carpet_fix",
				"hide": "true"
			},
			{
				"type": "execute",
				"command": "execute if block ~ ~1 ~ minecraft:air run give @a[limit=1,sort=nearest] kubejs:cut_carpet",
				"hide": "true"
			},
			{
				"type": "execute",
				"command": "execute if block ~ ~1 ~ minecraft:air run playsound minecraft:block.wool.break master @a ~ ~ ~ 1 1.5",
				"hide": "true"
			},
			{
				"type": "execute",
				"command": "execute if block ~ ~1 ~ minecraft:air run setblock ~ ~ ~ kubejs:floor_tiles",
				"hide": "true"
			},
			{
				"type": "damage_item"
			}
		]
})

	event.custom({
		"type": "lychee:block_clicking",
		"item_in": {
			"tag": "forge:tools/knives"
		},
		"block_in": "kubejs:soggy_carpet",
		"post": [
			{
				"type": "execute",
				"command": "function backrooms:carpet_fix",
				"hide": "true"
			},
			{
				"type": "execute",
				"command": "execute if block ~ ~1 ~ minecraft:air run give @a[limit=1,sort=nearest] kubejs:cut_carpet",
				"hide": "true"
			},
			{
				"type": "execute",
				"command": "execute if block ~ ~1 ~ minecraft:air run playsound minecraft:block.wool.break master @a ~ ~ ~ 1 1.5",
				"hide": "true"
			},
			{
				"type": "execute",
				"command": "execute if block ~ ~1 ~ minecraft:air run setblock ~ ~ ~ kubejs:floor_tiles",
				"hide": "true"
			},
			{
				"type": "damage_item"
			}
		]
})

	event.custom({
		"type": "lychee:block_clicking",
		"item_in": {
			"tag": "minecraft:pickaxes"
		},
		"block_in": "kubejs:floor_tiles",
		"post": [
			{
				"type": "damage_item"
			},
			{
				"type": "add_item_cooldown",
				"s": 0.1
			},
			{
				"type": "execute",
				"command": "particle block kubejs:floor_tiles ~ ~0.5 ~ 0 0 0 0.1 10 normal",
				"hide": "true"
			},
			{
				"type": "execute",
				"command": "playsound minecraft:block.deepslate.place master @a ~ ~ ~ 1 0",
				"hide": "true"
			},
			{
				"type": "execute",
				"command": "summon item ~ ~0.5 ~ {Motion:[0.1,0.2,0.0],Item:{id:'kubejs:concrete_piece',Count:1b}}",
				"hide": "true",
				"contextual": {
				"type": "chance",
				"chance": 0.10
				}
			},
			{
				"type": "execute",
				"command": "summon item ~ ~0.5 ~ {Motion:[-0.1,0.2,0.1],Item:{id:'kubejs:concrete_piece',Count:1b}}",
				"hide": "true",
				"contextual": {
				"type": "chance",
				"chance": 0.10
				}
			},
			{
				"type": "execute",
				"command": "summon item ~ ~0.5 ~ {Motion:[0.1,0.2,-0.1],Item:{id:'kubejs:concrete_piece',Count:1b}}",
				"hide": "true",
				"contextual": {
				"type": "chance",
				"chance": 0.10
				}
			}
		]
})

	event.custom({
		"type": "lychee:block_clicking",
		"item_in": {
			"tag": "minecraft:pickaxes"
		},
		"block_in": "kubejs:floor_tiles_full",
		"post": [
			{
				"type": "damage_item"
			},
			{
				"type": "execute",
				"command": "execute if block ~ ~1 ~ minecraft:air run setblock ~ ~ ~ kubejs:floor_tiles",
				"hide": "true"
			}
		]
})

})


BlockEvents.rightClicked('kubejs:carpet', event => {

	if (event.item.id == 'minecraft:brush' || event.item.id == 'kubejs:diamond_brush') {
		event.player.addItemCooldown(event.item.item, 1)
		let pos = event.block.pos
		event.server.runCommandSilent(`particle minecraft:campfire_signal_smoke ${pos.x} ${pos.y+1.3} ${pos.z} 1 0.1 1 0.001 2 force`)
		event.server.runCommandSilent(`playsound minecraft:item.brush.brushing.generic master @a ${pos.x} ${pos.y+0.3} ${pos.z} 1 1`)
		for (let i = 0; i <5;i++){
			if(Math.random()<0.1){
				event.block.popItemFromFace("kubejs:carpet_dust","up")
			}
		}
		
		if(event.item.id=='minecraft:brush'){
			event.player.damageHeldItem(event.hand,1)
			if(Math.random()<0.05){
				event.server.runCommandSilent(`summon silverfish ${pos.x} ${pos.y+1.3} ${pos.z} {Motion:[0.0,0.4,0.0]}`)
			}
		}
		
		}
	})

BlockEvents.rightClicked('minecraft:water_cauldron', event => {
	if(event.item.id!='kubejs:hot_steel'){return;}
	let pos = event.block.pos
	event.server.runCommandSilent(`execute positioned ${pos.x} ${pos.y} ${pos.z} run function backrooms:cauldron_empty`)
	event.server.runCommandSilent(`particle minecraft:cloud ${pos.x} ${pos.y+0.5} ${pos.z} 0.3 0.3 0.3 0.001 10 force`)
	event.server.runCommandSilent(`playsound minecraft:block.fire.extinguish master @a ${pos.x} ${pos.y+0.5} ${pos.z} 0.15 2`)
	event.server.runCommandSilent(`playsound minecraft:block.bubble_column.upwards_inside master @a ${pos.x} ${pos.y+0.5} ${pos.z} 1 2`)
	if(Math.random()<0.1) {
		event.player.give(Item.of('kubejs:cracked_steel'))
	} else {
		event.player.give(Item.of('immersiveengineering:ingot_steel'))
	} //doing it this way ensures the player quenching the steel is actually the one who receives the item
	event.item.count--
	
})