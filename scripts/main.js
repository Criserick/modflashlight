import * as mc from "@minecraft/server";

mc.world.events.tick.subscribe(() => {

  const time = mc.world.getTime();

  const isNight = time >= 13000 && time <= 23000;

  for (const player of mc.world.getPlayers()) {

    const hand = player.getComponent("inventory")
                       .container.getItem(0); 

    if (isNight && !hand) {
      player.getComponent("inventory")
            .container.setItem(0, new mc.ItemStack("minecraft:torch", 1));
    }
  }
});