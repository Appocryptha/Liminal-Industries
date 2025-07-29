ServerEvents.recipes(event => {

	event.custom({ //this just needs to stay to prevent the regular brushing animation
		"type": "lychee:block_interacting",
		"item_in": {
			"item": "minecraft:brush"
		},
		"block_in": "kubejs:carpet",
		"post": [
			
		]
})

	event.custom({ //this needs to stay to prevent the sponge from being placed down visually for a moment
		"type": "lychee:block_interacting",
		"item_in": {
			"item": "minecraft:sponge"
		},
		"block_in": "kubejs:soggy_carpet",
		"post": [
			
		]
})

	event.custom({ //this needs to stay to prevent the sponge from being placed down visually for a moment
		"type": "lychee:block_interacting",
		"item_in": {
			"item": "minecraft:wet_sponge"
		},
		"block_in": "kubejs:carpet",
		"post": [
			
		]
})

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

BlockEvents.rightClicked('kubejs:soggy_carpet', event => {
	if(event.item.id!='minecraft:sponge'){return;}
	let pos = event.block.pos
	event.server.runCommandSilent(`particle minecraft:cloud ${pos.x} ${pos.y+1.7} ${pos.z} 0.5 0.1 0.5 0.001 5 force`)
	event.server.runCommandSilent(`playsound minecraft:block.coral_block.place master @a ${pos.x} ${pos.y} ${pos.z} 1 0`)
	event.block.set("kubejs:carpet")
	if(event.item.count>1){
		event.item.count--
		event.player.give(Item.of('minecraft:wet_sponge'))
	} else {
		let realhand = event.hand=="MAIN_HAND" ? "mainhand" : "offhand"
		event.server.runCommandSilent(`item replace entity ${event.player.uuid} weapon.${realhand} with minecraft:wet_sponge`)
	}
	event.cancel()
})

BlockEvents.rightClicked('kubejs:carpet', event => {
	if(event.item.id!='minecraft:wet_sponge'){return;}
	let pos = event.block.pos
	event.server.runCommandSilent(`particle minecraft:falling_water ${pos.x} ${pos.y+1.1} ${pos.z} 1 0 1 0 100 force`)
	event.server.runCommandSilent(`playsound minecraft:block.coral_block.place master @a ${pos.x} ${pos.y} ${pos.z} 1 0`)
	event.server.runCommandSilent(`fill ${pos.x+1} ${pos.y} ${pos.z} ${pos.x-1} ${pos.y} ${pos.z} kubejs:soggy_carpet replace kubejs:carpet`)
	event.server.runCommandSilent(`fill ${pos.x} ${pos.y} ${pos.z+1} ${pos.x} ${pos.y} ${pos.z-1} kubejs:soggy_carpet replace kubejs:carpet`)
	if(event.item.count>1){
		event.item.count--
		event.player.give(Item.of('minecraft:sponge'))
	} else {
		let realhand = event.hand=="MAIN_HAND" ? "mainhand" : "offhand"
		event.server.runCommandSilent(`item replace entity ${event.player.uuid} weapon.${realhand} with minecraft:sponge`)
	}
	//doing it this way makes it so the sponge actually stays in the players hand! this was annoying me quite a bit
	event.cancel()
})

BlockEvents.leftClicked('kubejs:carpet', event => { //doing it this way ensures that the player who cuts the carpet is the one who receives the carpet
	if(!event.item.hasTag("forge:tools/knives")){return;}
	let pos = event.block.pos
	event.server.runCommandSilent(`execute positioned ${pos.x} ${pos.y} ${pos.z} run function backrooms:carpet_fix`)
	if(!event.block.up.blockState.isAir()){return;}
	event.block.set('kubejs:floor_tiles')
	event.player.give(Item.of('kubejs:cut_carpet'))
	event.player.damageHeldItem("MAIN_HAND",1)
	event.server.runCommandSilent(`playsound minecraft:block.wool.break master @a ${pos.x} ${pos.y} ${pos.z} 1 1.5`)
})

BlockEvents.leftClicked('kubejs:soggy_carpet', event => { //doing it this way ensures that the player who cuts the carpet is the one who receives the carpet
	if(!event.item.hasTag("forge:tools/knives")){return;}
	let pos = event.block.pos
	event.server.runCommandSilent(`execute positioned ${pos.x} ${pos.y} ${pos.z} run function backrooms:carpet_fix`)
	if(!event.block.up.blockState.isAir()){return;}
	event.block.set('kubejs:floor_tiles')
	event.player.give(Item.of('kubejs:cut_carpet'))
	event.player.damageHeldItem("MAIN_HAND",1)
	event.server.runCommandSilent(`playsound minecraft:block.wool.break master @a ${pos.x} ${pos.y} ${pos.z} 1 1.5`)
})

