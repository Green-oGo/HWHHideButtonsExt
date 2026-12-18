// ==UserScript==
// @name             HWHHideButtonsExt
// @name:en          HWHHideButtonsExt
// @name:ru          HWHHideButtonsExt
// @namespace        HWHHideButtonsExt
// @version          2.40
// @description      Extension for HeroWarsHelper script
// @description:en   Extension for HeroWarsHelper script
// @description:ru   Расширение для скрипта HeroWarsHelper
// @author           Green
// @license          Copyright Green
// @icon             https://i.ibb.co/9k7g3wqW/icon.png
// @match            https://www.hero-wars.com/*
// @match            https://www.hero-wars.cn/*
// @match            https://apps-1701433570146040.apps.fbsbx.com/*
// @run-at           document-start
// @downloadURL https://github.com/Green-oGo/HWHHideButtonsExt/raw/refs/heads/main/HWHHideButtonsExt.user.js
// @updateURL https://github.com/Green-oGo/HWHHideButtonsExt/raw/refs/heads/main/HWHHideButtonsExt.user.js
// ==/UserScript==

(async function () {
    /** Ждём загрузки Хелпера */
    await waitForHelper().then((found) => {
        if (!found) {
            console.log('%cObject for extension not found', 'color: red');
            return;
        }
    });
    async function waitForHelper(timeoutMs = 60000, stepMs = 200) {
        for (let waited = 0; waited < timeoutMs; waited += stepMs) {
            if (typeof HWHClasses !== 'undefined') return true;
            await new Promise((r) => setTimeout(r, stepMs));
        }
        return typeof HWHClasses !== 'undefined';
    }

    console.log('%cStart Extension ' + GM_info.script.name + ', v' + GM_info.script.version + ' by ' + GM_info.script.author, 'color: red');
    const { addExtentionName } = HWHFuncs;

    addExtentionName(GM_info.script.name, GM_info.script.version, GM_info.script.author);

    const { buttons, othersPopupButtons, i18nLangData, extintionsList} = HWHData;

    const { popup, confShow, setSaveVal, getSaveVal, I18N, getCheckBoxes, Events, setProgress, hideProgress} = HWHFuncs;

    const i18nLangDataEn = {
        HIDE_BUTTONS: 'Hide buttons',
        HIDE_BUTTONS_TITLE: 'Hide buttons in the "Others" section',
        HB_BUTTON_COLOR: 'Button color',
        HB_BUTTON_COLOR_TITLE: 'Change the color of buttons in the "Others" section',
        HB_BUTTON_COLOR_MESSAGE: 'Select color',
        HB_SELECT_BUTTONS:
          `Choose the buttons <br> you want to hide`,
        HB_APPLY: 'Apply',
        HB_OTHERS_SETTINGS:
          `<span style="color: White;">
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" style="width: 22px;height: 22px;"><path d="M487.4 315.7l-42.6-24.6c4.3-23.2 4.3-47 0-70.2l42.6-24.6c4.9-2.8 7.1-8.6 5.5-14-11.1-35.6-30-67.8-54.7-94.6-3.8-4.1-10-5.1-14.8-2.3L380.8 110c-17.9-15.4-38.5-27.3-60.8-35.1V25.8c0-5.6-3.9-10.5-9.4-11.7-36.7-8.2-74.3-7.8-109.2 0-5.5 1.2-9.4 6.1-9.4 11.7V75c-22.2 7.9-42.8 19.8-60.8 35.1L88.7 85.5c-4.9-2.8-11-1.9-14.8 2.3-24.7 26.7-43.6 58.9-54.7 94.6-1.7 5.4.6 11.2 5.5 14L67.3 221c-4.3 23.2-4.3 47 0 70.2l-42.6 24.6c-4.9 2.8-7.1 8.6-5.5 14 11.1 35.6 30 67.8 54.7 94.6 3.8 4.1 10 5.1 14.8 2.3l42.6-24.6c17.9 15.4 38.5 27.3 60.8 35.1v49.2c0 5.6 3.9 10.5 9.4 11.7 36.7 8.2 74.3 7.8 109.2 0 5.5-1.2 9.4-6.1 9.4-11.7v-49.2c22.2-7.9 42.8-19.8 60.8-35.1l42.6 24.6c4.9 2.8 11 1.9 14.8-2.3 24.7-26.7 43.6-58.9 54.7-94.6 1.5-5.5-.7-11.3-5.6-14.1zM256 336c-44.1 0-80-35.9-80-80s35.9-80 80-80 80 35.9 80 80-35.9 80-80 80z"></path></svg>
          </span>`,
        HB_OTHERS_SETTINGS_TITLE: 'Button settings',
        HB_OTHERS_SETTINGS_MESSAGE: 'Button setting in the "Others" section',
        HB_CHANGE_COLOR_EXTENSION_BUTTONS: '<span style="color: green;"> Change the color of extension buttons </span>',
        HB_COLOR_GREEN: 'Green',
        HB_COLOR_BROWN: 'Brown',
        HB_COLOR_BLUE: 'Blue',
        HB_COLOR_VIOLET: 'Violet',
        HB_COLOR_YELLOW: 'Yellow',
        HB_COLOR_ORANGE: 'Orange',
        HB_COLOR_INDIGO: 'Indigo',
        HB_COLOR_PINK: 'Pink',
        HB_COLOR_RED: 'Red',
        HB_COLOR_GRAPHITE: 'Graphite',
        HB_GRAPHICS_SWITCH_ON_TITLE: 'Turn on game graphics',
        HB_GRAPHICS_SWITCH_OFF_TITLE: 'Turn off game graphics',
        HB_GRAPHICS_SWITCH_OFF:
          `<span style="color: Lime;">
			<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="22px" height="22px" viewBox="0 0 512 512" fill="currentColor" xml:space="preserve">
					<path d="M237.545,255.816c9.899,0,18.468-3.609,25.696-10.848c7.23-7.229,10.854-15.799,10.854-25.694V36.547
						c0-9.9-3.62-18.464-10.854-25.693C256.014,3.617,247.444,0,237.545,0c-9.9,0-18.464,3.621-25.697,10.854
						c-7.233,7.229-10.85,15.797-10.85,25.693v182.728c0,9.895,3.617,18.464,10.85,25.694
						C219.081,252.207,227.648,255.816,237.545,255.816z"/>
					<path d="M433.836,157.887c-15.325-30.642-36.878-56.339-64.666-77.084c-7.994-6.09-17.035-8.47-27.123-7.139
						c-10.089,1.333-18.083,6.091-23.983,14.273c-6.091,7.993-8.418,16.986-6.994,26.979c1.423,9.998,6.139,18.037,14.133,24.128
						c18.645,14.084,33.072,31.312,43.25,51.678c10.184,20.364,15.27,42.065,15.27,65.091c0,19.801-3.854,38.688-11.561,56.678
						c-7.706,17.987-18.13,33.544-31.265,46.679c-13.135,13.131-28.688,23.551-46.678,31.261c-17.987,7.71-36.878,11.57-56.673,11.57
						c-19.792,0-38.684-3.86-56.671-11.57c-17.989-7.71-33.547-18.13-46.682-31.261c-13.129-13.135-23.551-28.691-31.261-46.679
						c-7.708-17.99-11.563-36.877-11.563-56.678c0-23.026,5.092-44.724,15.274-65.091c10.183-20.364,24.601-37.591,43.253-51.678
						c7.994-6.095,12.703-14.133,14.133-24.128c1.427-9.989-0.903-18.986-6.995-26.979c-5.901-8.182-13.844-12.941-23.839-14.273
						c-9.994-1.332-19.085,1.049-27.268,7.139c-27.792,20.745-49.344,46.442-64.669,77.084c-15.324,30.646-22.983,63.288-22.983,97.927
						c0,29.697,5.806,58.054,17.415,85.082c11.613,27.028,27.218,50.34,46.826,69.948c19.602,19.603,42.919,35.215,69.949,46.815
						c27.028,11.615,55.388,17.426,85.08,17.426c29.693,0,58.052-5.811,85.081-17.426c27.031-11.604,50.347-27.213,69.952-46.815
						c19.602-19.602,35.207-42.92,46.818-69.948s17.412-55.392,17.412-85.082C456.809,221.174,449.16,188.532,433.836,157.887z"/>
			</svg>
          </span>`,
        HB_GRAPHICS_SWITCH_ON:
          `<span style="color: Silver;">
			<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="22px" height="22px" viewBox="0 0 512 512" fill="currentColor" xml:space="preserve">
					<path d="M237.545,255.816c9.899,0,18.468-3.609,25.696-10.848c7.23-7.229,10.854-15.799,10.854-25.694V36.547
						c0-9.9-3.62-18.464-10.854-25.693C256.014,3.617,247.444,0,237.545,0c-9.9,0-18.464,3.621-25.697,10.854
						c-7.233,7.229-10.85,15.797-10.85,25.693v182.728c0,9.895,3.617,18.464,10.85,25.694
						C219.081,252.207,227.648,255.816,237.545,255.816z"/>
					<path d="M433.836,157.887c-15.325-30.642-36.878-56.339-64.666-77.084c-7.994-6.09-17.035-8.47-27.123-7.139
						c-10.089,1.333-18.083,6.091-23.983,14.273c-6.091,7.993-8.418,16.986-6.994,26.979c1.423,9.998,6.139,18.037,14.133,24.128
						c18.645,14.084,33.072,31.312,43.25,51.678c10.184,20.364,15.27,42.065,15.27,65.091c0,19.801-3.854,38.688-11.561,56.678
						c-7.706,17.987-18.13,33.544-31.265,46.679c-13.135,13.131-28.688,23.551-46.678,31.261c-17.987,7.71-36.878,11.57-56.673,11.57
						c-19.792,0-38.684-3.86-56.671-11.57c-17.989-7.71-33.547-18.13-46.682-31.261c-13.129-13.135-23.551-28.691-31.261-46.679
						c-7.708-17.99-11.563-36.877-11.563-56.678c0-23.026,5.092-44.724,15.274-65.091c10.183-20.364,24.601-37.591,43.253-51.678
						c7.994-6.095,12.703-14.133,14.133-24.128c1.427-9.989-0.903-18.986-6.995-26.979c-5.901-8.182-13.844-12.941-23.839-14.273
						c-9.994-1.332-19.085,1.049-27.268,7.139c-27.792,20.745-49.344,46.442-64.669,77.084c-15.324,30.646-22.983,63.288-22.983,97.927
						c0,29.697,5.806,58.054,17.415,85.082c11.613,27.028,27.218,50.34,46.826,69.948c19.602,19.603,42.919,35.215,69.949,46.815
						c27.028,11.615,55.388,17.426,85.08,17.426c29.693,0,58.052-5.811,85.081-17.426c27.031-11.604,50.347-27.213,69.952-46.815
						c19.602-19.602,35.207-42.92,46.818-69.948s17.412-55.392,17.412-85.082C456.809,221.174,449.16,188.532,433.836,157.887z"/>
			</svg>
          </span>`,
        HB_GRAPHICS_SWITCH_OFF_MESSAGE:
          `You are going to <span style="color: Lime;"> turn of </span> game graphics
          <br><span style="color: DeepSkyBlue;">The game will restart automatically to apply the changes</span>
          <br> <br> This mode disables the game's graphics and keeps only the essential script buttons active.
          This significantly lowers the strain on your computer, which is perfect for running multiple accounts during long tasks like titanite mining.
          <br>Click the same button again to <span style="color: Lime;">restore the graphics</span>
          <br><br>`,
        HB_GRAPHICS_SWITCH_ON_MESSAGE:
          `You are going to <span style="color: Lime;"> turn on </span> game graphics
          <br><span style="color: DeepSkyBlue;">The game will restart automatically to apply the changes</span>
          <br><br>`,
        HB_DO_NOT_SHOW_AGAIN: 'Don\'t show this window again',


        IS_IMPROVING_SKILLS: 'Skills Improvement',
        IS_IMPROVING_SKILLS_TITLE: 'Automatic Skills Improvement',
        IS_IMPROVING_SKILLS_MESSAGE: `To enable automatic skills improvement, you need to select heroes and turn on automatic improvement.
          The script will notify you when the skills for selected heroes are upgraded to the maximum available level.
          <br><br>The first skills improvement occurs during game loading. If you turn on a timer, repeated improvements will occur after 25 minutes.
          <br><br><span style='color: red;'>When automatic improvement is disabled, skills won't be upgraded regardless of the timer status</span>
          <br><br>You need to reload the game to apply changes`,
        IS_TURN_ON_SKILL_IMPROVEMENT: 'Turn On',
        IS_TURN_ON_SKILL_IMPROVEMENT_TITLE: 'Turn on automatic skills improvement',
        IS_TURN_ON_SKILL_IMPROVEMENT_MESSAGE: 'Automatic skills improvement is enabled',
        IS_TURN_OFF_SKILL_IMPROVEMENT: 'Turn Off',
        IS_TURN_OFF_SKILL_IMPROVEMENT_TITLE: 'Turn off automatic skills improvement',
        IS_TURN_OFF_SKILL_IMPROVEMENT_MESSAGE: 'Automatic skills improvement is disabled',
        IS_HEROES: 'Heroes',
        IS_HEROES_TITLE: 'Select heroes for skills improvement',
        IS_SELECT_HEROES: 'Select heroes<br>to improve their skills',
        IS_HAVE_NO_HEROES: 'You have no heroes that can improve their skills',
        IS_NO_HEROES_SELECTED: 'Automatic skills improvement is enabled, but no heroes are selected.<br>Select heroes or disable automatic improvement.',
        IS_IMPROVING_SKILLS_RESULT: 'Hero skills improved <span style="color: Lime;">{skillPointsSpent}</span> times',
        IS_SKILLS_IMPROVED_TO_MAXIMUM_LEVEL: 'Maximum available hero skill level reached. Improve current heroes or select different ones',
        IS_NOT_ENOUGH_GOLD: 'Not enough gold to further improve hero skills',
        IS_TURN_ON_TIMER: 'Enable Timer',
        IS_TURN_ON_TIMER_MESSAGE: 'Automatic skills improvement activated',
        IS_TURN_OFF_TIMER: 'Disable Timer',
        IS_TURN_OFF_TIMER_MESSAGE: 'Automatic skills improvement deactivated',
        IS_TURN_ON_TIMER_TITLE: 'Turn on automatic skills improvement',
        IS_TURN_OFF_TIMER_TITLE: 'Turn off automatic skills improvement',
        IS_IMPROVING_SKILLS_TIMER_RESULT: `Hero skills improved <span style="color: Lime;">{skillPointsSpent}</span> times <br> Next upgrade in <span style="color:Lime;"> 25 </span> minutes`,
        LR_LUCKY_ROAD:'Lucky Road',
        LR_LUCKY_ROAD_TITLE:'"Spend lucky" coins',
        LR_NO_EVENT: 'The event is not active',
        LR_LUCKY_ROAD_RESULT_MESSAGE: `"Lucky coins" spent: <span style="color:Lime;"> {counter} </span>`,
        LR_LUCKY_ROAD_RESULT:
          `<br><div class="PopUp_text" style="text-align: left;"> Emeralds: <span style="color:Lime;"> {starMoney} </span> </div>
          <div class="PopUp_text" style="text-align: left;">Energy: <span style="color:Lime;"> {stamina} </span></div>
          <div class="PopUp_text" style="text-align: left;">Elemental Catalyst: <span style="color:Lime;"> {elementalCatalyst} </span></div>
          <div class="PopUp_text" style="text-align: left;">Primal Catalyst: <span style="color:Lime;"> {primalCatalyst} </span></div>
          <div class="PopUp_text" style="text-align: left;">Gold: <span style="color:Lime;"> {gold} </span></div>
          <div class="PopUp_text" style="text-align: left;">Titan Potion: <span style="color:Lime;"> {titanPotion} </span></div>
          <div class="PopUp_text" style="text-align: left;">Titan Skin Stones: <span style="color:Lime;"> {titanSkinStone} </span></div>
          <div class="PopUp_text" style="text-align: left;">Titan Artifact Spheres: <span style="color:Lime;"> {titanArtifactSphere} </span></div>
          <div class="PopUp_text" style="text-align: left;">Titan Summoning Spheres: <span style="color:Lime;"> {summoningSphere} </span></div>
          <div class="PopUp_text" style="text-align: left;">Artifact Seal Chests: <span style="color:Lime;"> {artifactSealChest} </span></div>
          <div class="PopUp_text" style="text-align: left;">Artifact Crown Chests: <span style="color:Lime;"> {artifactCrownChest} </span></div>
          <div class="PopUp_text" style="text-align: left;">Essence Of The Elements: <span style="color:Lime;"> {essenceOfTheElements} </span></div>
          <div class="PopUp_text" style="text-align: left;">Elemental Tournament Coins: <span style="color:Lime;"> {elementalTournamentCoin} </span></div>`,
        LR_LUCKY_ROAD_PROGRESS: `"Lucky coins" spent: <span style="color:Lime;"> {counter} </span> / {numberOfExchanges}`,
        LR_NOT_ENOUGH_COINS: '<span style="font-size: 30px;">No money</span><br> <span style="color: LimeGreen; font-size: 30px;">No money, no honey </span>',
        AC_IMPROVE_CASTLE: 'Upgrade Castle',
        AC_IMPROVE_CASTLE_TITLE: 'Upgrade Castle in Area of Conquest',
        AC_HAVE_COINS: `"Superior coins" available: <span style="color:Lime;"> {haveCoins} </span>`,
        AC_NEED_TO_SPEND_COINS: `<br> Remaining coins to spend for quests: <span style="color:Lime;"> {remainingCoinsToSpend} </span>`,
        AC_TASKS_COMPLETED: `<br> <span style="color:Lime;"> Coin spending quests completed </span>`,
        AC_INCORRECT_VALUE: 'Invalid value',
        AC_CLAN_CASTLE_UPGRADE: '"Superior coins" spent: <span style="color:Lime;"> {spendCoins} </span>',
        AC_WHEEL_OF_WISHES: 'Wheel of Wishes',
        AC_WHEEL_OF_WISHES_TITLE: 'Spin the "Wheel of Wishes" in the "Fate\'s Wish" event',
        LR_WHEEL_OF_WISHES_PROGRESS: `"Wish Coin" spent: <span style="color:Lime;"> {counter} </span> / {numberOfExchanges}`,
        LR_WHEEL_OF_WISHES_RESULT_MESSAGE: `"Wish Coin" spent: <span style="color:Lime;"> {wishCoincounter} </span>
        <br> Received the "Seal of Fate": <span style="color:Lime;"> {SealOfFateCounter} </span>`,
        TR_TITAN_RESOURCES: 'Titan Resources',
        TR_TITAN_RESOURCES_TITLE: 'View how many resources are needed to upgrade titans',
        TR_HAVE_NO_TITANS: 'You have no Titans',
        TR_SELECT_TITANS: 'Select the titans',
        TR_ALL_TITANS: `<span style="font-size: 27px;"> Titans selected: <span style="color:green;">{numberOfTitans}</span> <br> Resource: <span style="color:LightSeaGreen;"> needed </span> / <span style="color:green;"> owned </span> / difference </span>`,
        TR_ALL_TITANS_NEED_TITAN_POTIONS: `Titan potions: <span style="color: LightSeaGreen;">{needTitanPotion}</span> / <span style="color:{color};">{haveTitanPotion}</span> / {difference}`,
        TR_ALL_TITANS_NEED_ARTIFACT_ESSENCE: `<br> Artifact essence: <span style="color:LightSeaGreen;">{needArtifactEssence}</span>  / <span style="color:{color};">{haveArtifactEssence}</span> / {difference}`,
        TR_ALL_TITANS_NEED_GOLD: `<br> Gold: <span style="color:LightSeaGreen;"> {needGold}</span> / <span style="color:{color};"> {haveGold} </span> / {difference}`,
        TR_ALL_TITANS_NEED_SKIN_STONES: `<br> Skin stones (available skins): <span style="color:LightSeaGreen;">{needSkinStones}</span>  / <span style="color:{color};">{haveSkinStones}</span> / {difference}`,
        TR_ALL_TITANS_NEED_SKIN_STONES_ALL_SKINS: `<br>Available + paid skins: <span style="color:LightSeaGreen;">{needSkinStonesAllSkins}</span>  / <span style="color:{color};">{haveSkinStones}</span> / {difference}`,
        TR_TITAN_LEVEL: `Titan level <span style="color:green;"> {titanLevel} </span>`,
        TR_NEED_TITAN_POTIONS: ` Potions up to 130: <span style="color:LightSeaGreen;">{needTitanPotion}</span>`,
        TR_ARTIFACT_LEVEL_0: `Weapon - lvl <span style="color:green;"> {artifactLevel} </span>`,
        TR_ARTIFACT_LEVEL_1: `Crown - lvl <span style="color:green;"> {artifactLevel} </span>`,
        TR_ARTIFACT_LEVEL_2: `Seal - lvl <span style="color:green;"> {artifactLevel} </span>`,
        TR_NEED_ARTIFACT_ESSENCE: ` Essence up to 130: <span style="color:LightSeaGreen;">{needArtifactEssence}</span>`,
        TR_NEED_GOLD: ` Gold up to 130: <span style="color:LightSeaGreen;"> {needGold}</span>`,
        TR_SKIN_LEVEL: ` - lvl <span style="color:green;"> {skinLevel} </span>`,
        TR_BUY_SKIN: `<span style="color:red;"> - paid skins - </span>`,
        TR_NEED_SKIN_STONES: ` Stones up to 60: <span style="color:LightSeaGreen;"> {costUpgradingSkin}</span>`,
        TR_SELECT_ALL_TITANS: `<span style="color:green;"> All owned titans </span>`,
        TR_SELECT_ALL_TITANS_TITLE: `Show information for all owned titans`,
        PU_PET_UPGRADE: `Upgrade pet`,
        PU_PET_UPGRADE_TITLE: `Equip and upgrade stones, and level up the selected pet`,
        PU_SHOULD_UPGRADE_LEVEL: `Level up`,
        PU_SHOULD_UPGRADE_LEVEL_TITLE: `Allow the script to automatically level up the pet using potions`,
        PU_SHOULD_PROMOTE_RANK: `Promote rank`,
        PU_SHOULD_PROMOTE_RANK_TITLE: `Allow the script to evolve the pet and promote its rank when all slots are filled`,
        PU_SHOULD_EQUIP_GEARS: `Equip stones`,
        PU_SHOULD_EQUIP_GEARS_TITLE: `Allow the script to automatically insert available equipment stones into empty slots`,
        PU_SHOULD_BUY_GEARS: `Buy stones`,
        PU_SHOULD_BUY_GEARS_TITLE: `Allow the script to buy missing equipment stones for Chaos Particles`,
        PU_NO_PETS_AVAILABLE: `All your pets have already reached max level, rank, and stone upgrade limit, or there are no pets on the account`,
        PU_UPGRADE_START: `Pet upgrade: <span style="color:Lime; font-weight:bold;"> {petName} </span><br>`,
        PU_LEVEL_UPGRADE: `<span style="color:DeepSkyBlue; font-weight:bold;"> Level up </span><br>`,
        PU_UNKNOWN_ERROR: `<span style="color:red; font-weight:bold;">An unexpected error occurred! Script stopped </span><br>`,
        PU_GEAR_UPGRADE: `<span style="color:DeepSkyBlue; font-weight:bold;"> Stone upgrade </span> <br>`,
        PU_LEVEL_UPGRADE_SUCCESS_TO: `Pet level increased to <span style="color:Lime; font-weight:bold;"> {level} </span><br>`,
        PU_LEVEL_UPGRADE_MAX: `<span style="color:Lime; font-weight:bold;"> Pet is at max level </span><br>`,
        PU_LEVEL_UPGRADE_FAIL: `<span style="color:red;">Level not increased.</span> Not enough pet potions <br>`,
        PU_LEVEL_UPGRADE_SKIPPED: `<span style="color:Yellow; font-weight:bold;"> Pet level up is disabled in settings </span><br>`,
        PU_GEAR_ALREADY_EQUIPPED: `Stone in slot #<span style="color:Lime;">{slotNumber}</span> is already equipped`,
        PU_GEAR_OPERATIONS_FORBIDDEN: `Stone in slot #<span style="color:Lime;">{slotNumber}</span> <span style="color:red;"> is missing </span> <span style="color:Yellow; font-weight:bold;"> Equipping and buying are disabled in settings</span> <br>`,
        PU_GEAR_BUY_FORBIDDEN: `Stone for slot #<span style="color:Lime;">{slotNumber}</span> <span style="color:red;"> is not available </span> <span style="color:Yellow; font-weight:bold;">. Buying is disabled in settings</span> <br>`,
        PU_GEAR_INSERT_SUCCESS: `<span style="color:Lime;"> Inserted </span> stone into slot #<span style="color:Lime;">{slotNumber}</span>`,
        PU_GEAR_BUY_AND_INSERT: `<span style="color:Fuchsia;"> Bought </span> stone and inserted into slot #<span style="color:Lime;">{slotNumber}</span>`,
        PU_GEAR_LACK_OF_CHAOS: `<span style="color:red;"> Skipping </span> slot #<span style="color:Lime;">{slotNumber}</span>: No stone and not enough Chaos Particles to buy <br>`,
        PU_GEAR_LEVEL_LOCKED: `Slot #<span style="color:Lime;">{slotNumber}</span> <span style="color:red;"> is locked</span>: Requires pet level {petLevel}<br>`,
        PU_GEAR_ALREADY_MAX_LEVEL: ` and upgraded to max level: <span style="color:Gold; font-weight:bold;"> {maxGearLevel} </span><br>`,
        PU_GEAR_UPGRADE_SUCCESS: `. Upgraded to <span style="color:Lime;"> {currentGearLevel} </span> / {maxGearLevel} lvl.<br>`,
        PU_GEAR_LACK_OF_RESOURCES: `. <span style="color:red;">Not enough gold or Chaos Particles to upgrade</span><br>`,
        PU_GEAR_PROMOTE_SUCCESS: `Pet promoted to <span style="color: {color}; font-weight:bold;">{colorName}</span><br>`,
        PU_GEAR_PROMOTE_SKIPPED: `<span style="color:Yellow; font-weight:bold;"> All slots are full, but rank promotion is disabled in settings </span><br>`,
        PU_PET_COLOR: `Current pet rank <span style="color: {color}; font-weight:bold;">{colorName}</span><br>`,
        PU_UPGRADE_FINISH: `<span style="color:Lime; font-weight:bold;"> Pet upgrade complete </span>`,
        PU_SELECT_PET: `Select a pet`,
        PU_BUTTON_GO: `Start`,
        PU_GEAR_BUY_UNAVAILABLE: `<span style="color:red;"> Skipping </span> slot #<span style="color:Lime;">{slotNumber}</span>. Item is out of stock, and purchase is unavailable <br>`,
        PU_SHOULD_UPGRADE_GEARS: `Upgrade stones`,
        PU_SHOULD_UPGRADE_GEARS_TITLE: `Allow the script to automatically upgrade the level of equipped stones for Chaos Particles`,
        PU_UPGRADE_GEARS_SKIPPED: `. Upgrading <span style="color:red;"> is disabled</span>. Current level: <span style="color:Lime;"> {currentGearLevel} </span> / {maxGearLevel}<br>`,
        PU_NO_ACTIONS_SELECTED: `<span style="color:red; font-weight:bold;">No actions selected for pet upgrade </span>`,
        IS_SELECT_ALL_HEROES: `<span style="color:green;"> All owned heroes </span>`,
        IS_SELECT_ALL_HEROES_TITLE: `Upgrade skills for all owned heroes`,
    };

    i18nLangData['en'] = Object.assign(i18nLangData['en'], i18nLangDataEn);

    const i18nLangDataRu = {
        BATTLE_RECALCULATION: 'Предрасчет боя',
        HIDE_BUTTONS: 'Скрыть кнопки',
        HIDE_BUTTONS_TITLE: 'Скрыть кнопки в разделе "разное"',
        HB_BUTTON_COLOR: 'Цвет',
        HB_BUTTON_COLOR_TITLE: 'Изменить цвет кнопок в разделе "разное"',
        HB_BUTTON_COLOR_MESSAGE: 'Выберите цвет',
        HB_SELECT_BUTTONS:
          `Выберите кнопки, <br> которые нужно скрыть`,
        HB_APPLY: 'Применить',
        HB_OTHERS_SETTINGS:
          `<span style="color: White;">
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" style="width: 22px;height: 22px;"><path d="M487.4 315.7l-42.6-24.6c4.3-23.2 4.3-47 0-70.2l42.6-24.6c4.9-2.8 7.1-8.6 5.5-14-11.1-35.6-30-67.8-54.7-94.6-3.8-4.1-10-5.1-14.8-2.3L380.8 110c-17.9-15.4-38.5-27.3-60.8-35.1V25.8c0-5.6-3.9-10.5-9.4-11.7-36.7-8.2-74.3-7.8-109.2 0-5.5 1.2-9.4 6.1-9.4 11.7V75c-22.2 7.9-42.8 19.8-60.8 35.1L88.7 85.5c-4.9-2.8-11-1.9-14.8 2.3-24.7 26.7-43.6 58.9-54.7 94.6-1.7 5.4.6 11.2 5.5 14L67.3 221c-4.3 23.2-4.3 47 0 70.2l-42.6 24.6c-4.9 2.8-7.1 8.6-5.5 14 11.1 35.6 30 67.8 54.7 94.6 3.8 4.1 10 5.1 14.8 2.3l42.6-24.6c17.9 15.4 38.5 27.3 60.8 35.1v49.2c0 5.6 3.9 10.5 9.4 11.7 36.7 8.2 74.3 7.8 109.2 0 5.5-1.2 9.4-6.1 9.4-11.7v-49.2c22.2-7.9 42.8-19.8 60.8-35.1l42.6 24.6c4.9 2.8 11 1.9 14.8-2.3 24.7-26.7 43.6-58.9 54.7-94.6 1.5-5.5-.7-11.3-5.6-14.1zM256 336c-44.1 0-80-35.9-80-80s35.9-80 80-80 80 35.9 80 80-35.9 80-80 80z"></path></svg>
          </span>`,
        HB_OTHERS_SETTINGS_TITLE: 'Настройки кнопок',
        HB_OTHERS_SETTINGS_MESSAGE: 'Настройки кнопок в разделе "Разное"',
        HB_CHANGE_COLOR_EXTENSION_BUTTONS: '<span style="color: green;"> Изменить цвет кнопок расширений </span>',
        HB_COLOR_GREEN: 'Зеленый',
        HB_COLOR_BROWN: 'Коричневый',
        HB_COLOR_BLUE: 'Синий',
        HB_COLOR_VIOLET: 'Фиолетовый',
        HB_COLOR_YELLOW: 'Желтый',
        HB_COLOR_ORANGE: 'Оранжевый',
        HB_COLOR_INDIGO: 'Индиго',
        HB_COLOR_PINK: 'Розовый',
        HB_COLOR_RED: 'Красный',
        HB_COLOR_GRAPHITE: 'Серый',
        HB_GRAPHICS_SWITCH_ON_TITLE: 'Включить графику игры',
        HB_GRAPHICS_SWITCH_OFF_TITLE: 'Выключить графику игры',
        HB_GRAPHICS_SWITCH_OFF:
        `<span style="color: Lime;">
			<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="22px" height="22px" viewBox="0 0 512 512" fill="currentColor" xml:space="preserve">
					<path d="M237.545,255.816c9.899,0,18.468-3.609,25.696-10.848c7.23-7.229,10.854-15.799,10.854-25.694V36.547
						c0-9.9-3.62-18.464-10.854-25.693C256.014,3.617,247.444,0,237.545,0c-9.9,0-18.464,3.621-25.697,10.854
						c-7.233,7.229-10.85,15.797-10.85,25.693v182.728c0,9.895,3.617,18.464,10.85,25.694
						C219.081,252.207,227.648,255.816,237.545,255.816z"/>
					<path d="M433.836,157.887c-15.325-30.642-36.878-56.339-64.666-77.084c-7.994-6.09-17.035-8.47-27.123-7.139
						c-10.089,1.333-18.083,6.091-23.983,14.273c-6.091,7.993-8.418,16.986-6.994,26.979c1.423,9.998,6.139,18.037,14.133,24.128
						c18.645,14.084,33.072,31.312,43.25,51.678c10.184,20.364,15.27,42.065,15.27,65.091c0,19.801-3.854,38.688-11.561,56.678
						c-7.706,17.987-18.13,33.544-31.265,46.679c-13.135,13.131-28.688,23.551-46.678,31.261c-17.987,7.71-36.878,11.57-56.673,11.57
						c-19.792,0-38.684-3.86-56.671-11.57c-17.989-7.71-33.547-18.13-46.682-31.261c-13.129-13.135-23.551-28.691-31.261-46.679
						c-7.708-17.99-11.563-36.877-11.563-56.678c0-23.026,5.092-44.724,15.274-65.091c10.183-20.364,24.601-37.591,43.253-51.678
						c7.994-6.095,12.703-14.133,14.133-24.128c1.427-9.989-0.903-18.986-6.995-26.979c-5.901-8.182-13.844-12.941-23.839-14.273
						c-9.994-1.332-19.085,1.049-27.268,7.139c-27.792,20.745-49.344,46.442-64.669,77.084c-15.324,30.646-22.983,63.288-22.983,97.927
						c0,29.697,5.806,58.054,17.415,85.082c11.613,27.028,27.218,50.34,46.826,69.948c19.602,19.603,42.919,35.215,69.949,46.815
						c27.028,11.615,55.388,17.426,85.08,17.426c29.693,0,58.052-5.811,85.081-17.426c27.031-11.604,50.347-27.213,69.952-46.815
						c19.602-19.602,35.207-42.92,46.818-69.948s17.412-55.392,17.412-85.082C456.809,221.174,449.16,188.532,433.836,157.887z"/>
			</svg>
        </span>`,
        HB_GRAPHICS_SWITCH_ON:
        `<span style="color: Silver;">
			<svg version="1.1" xmlns="http://www.w3.org/2000/svg" width="22px" height="22px" viewBox="0 0 512 512" fill="currentColor" xml:space="preserve">
					<path d="M237.545,255.816c9.899,0,18.468-3.609,25.696-10.848c7.23-7.229,10.854-15.799,10.854-25.694V36.547
						c0-9.9-3.62-18.464-10.854-25.693C256.014,3.617,247.444,0,237.545,0c-9.9,0-18.464,3.621-25.697,10.854
						c-7.233,7.229-10.85,15.797-10.85,25.693v182.728c0,9.895,3.617,18.464,10.85,25.694
						C219.081,252.207,227.648,255.816,237.545,255.816z"/>
					<path d="M433.836,157.887c-15.325-30.642-36.878-56.339-64.666-77.084c-7.994-6.09-17.035-8.47-27.123-7.139
						c-10.089,1.333-18.083,6.091-23.983,14.273c-6.091,7.993-8.418,16.986-6.994,26.979c1.423,9.998,6.139,18.037,14.133,24.128
						c18.645,14.084,33.072,31.312,43.25,51.678c10.184,20.364,15.27,42.065,15.27,65.091c0,19.801-3.854,38.688-11.561,56.678
						c-7.706,17.987-18.13,33.544-31.265,46.679c-13.135,13.131-28.688,23.551-46.678,31.261c-17.987,7.71-36.878,11.57-56.673,11.57
						c-19.792,0-38.684-3.86-56.671-11.57c-17.989-7.71-33.547-18.13-46.682-31.261c-13.129-13.135-23.551-28.691-31.261-46.679
						c-7.708-17.99-11.563-36.877-11.563-56.678c0-23.026,5.092-44.724,15.274-65.091c10.183-20.364,24.601-37.591,43.253-51.678
						c7.994-6.095,12.703-14.133,14.133-24.128c1.427-9.989-0.903-18.986-6.995-26.979c-5.901-8.182-13.844-12.941-23.839-14.273
						c-9.994-1.332-19.085,1.049-27.268,7.139c-27.792,20.745-49.344,46.442-64.669,77.084c-15.324,30.646-22.983,63.288-22.983,97.927
						c0,29.697,5.806,58.054,17.415,85.082c11.613,27.028,27.218,50.34,46.826,69.948c19.602,19.603,42.919,35.215,69.949,46.815
						c27.028,11.615,55.388,17.426,85.08,17.426c29.693,0,58.052-5.811,85.081-17.426c27.031-11.604,50.347-27.213,69.952-46.815
						c19.602-19.602,35.207-42.92,46.818-69.948s17.412-55.392,17.412-85.082C456.809,221.174,449.16,188.532,433.836,157.887z"/>
			</svg>
        </span>`,
        HB_GRAPHICS_SWITCH_OFF_MESSAGE:
        `Вы собираетесь <span style="color: Lime;">отключить</span> графику игры
        <br><span style="color: DeepSkyBlue;"> Для применения изменений игра будет перезагружена автоматически </span>
        <br> <br> Отключается визуальная часть игры, остаются активными только кнопки скрипта.
        Это значительно снижает нагрузку на компьютер, что особенно полезно при копании титанита несколькими аккаунтами одновременно.
        <br>Чтобы <span style="color: Lime;">включить графику </span> обратно, просто нажмите на эту же кнопку.
        <br><br>`,
        HB_GRAPHICS_SWITCH_ON_MESSAGE:
        `Вы собираетесь <span style="color: Lime;">включить</span> графику игры
        <br><span style="color: DeepSkyBlue;"> Для применения изменений игра будет перезагружена автоматически </span>
        <br><br>`,
        HB_DO_NOT_SHOW_AGAIN: `Больше не показывать это сообщение`,

        IS_IMPROVING_SKILLS: 'Улучшение умений',
        IS_IMPROVING_SKILLS_TITLE: 'Автоматическое улучшение умений героев',
        IS_IMPROVING_SKILLS_MESSAGE: `Для автоматического улучшения умений необходимо выбрать героев, и включить автоматическое улучшение.
          Скрипт оповестит, когда умения для выбранных героев будут улучшены до максимально доступного уровня.
          <br> <br> Первое улучшение умений происходит во время загрузки игры.
          Если добавить таймер, то повторное улучшение будет происходить каждые 25 минут.
          <br> <br> <span style="color: red;">При выключении автоматического улучшения умения не улучшаются, независимо от состояния таймера</span>
          <br> <br> Для применения изменений необходимо перезагрузить игру`,
        IS_TURN_ON_SKILL_IMPROVEMENT: 'Включить',
        IS_TURN_ON_SKILL_IMPROVEMENT_TITLE: 'Включить автоматическое улучшение умений',
        IS_TURN_ON_SKILL_IMPROVEMENT_MESSAGE: 'Автоматическое улучшение  умений включено',
        IS_TURN_OFF_SKILL_IMPROVEMENT: 'Выключить',
        IS_TURN_OFF_SKILL_IMPROVEMENT_TITLE: 'Выключить автоматическое улучшение умений',
        IS_TURN_OFF_SKILL_IMPROVEMENT_MESSAGE: 'Автоматическое улучшение умений выключено',
        IS_HEROES: 'Герои',
        IS_HEROES_TITLE: 'Выбрать героев для улучшения умений',
        IS_SELECT_HEROES: 'Выберите героев, <br> которым улучшать умения',
        IS_HAVE_NO_HEROES: 'У Вас нет героев, которым можно улучшить умения',
        IS_NO_HEROES_SELECTED: 'Автоматическое улучшение умений включено, но герои не выбраны. <br>Выберите героев или выключите автоматическое улучшение умений.',
        IS_IMPROVING_SKILLS_RESULT: 'Умения героев улучшены <span style="color: Lime;">{skillPointsSpent}</span> раз',
        IS_SKILLS_IMPROVED_TO_MAXIMUM_LEVEL: 'Достигнут максимальный доступный уровень умений героев. Улучшите текущих героев или выберите других',
        IS_NOT_ENOUGH_GOLD: 'Для дальнейшего улучшения умений героя недостаточно золота',
        IS_TURN_ON_TIMER: 'Добавить таймер',
        IS_TURN_ON_TIMER_MESSAGE: 'Автоматическое улучшение умений по таймеру включено',
        IS_TURN_OFF_TIMER: 'Убрать таймер',
        IS_TURN_OFF_TIMER_MESSAGE: 'Автоматическое улучшение умений по таймеру выключено',
        IS_TURN_ON_TIMER_TITLE: 'Включить автоматическое улучшение умений',
        IS_TURN_OFF_TIMER_TITLE: 'Выключить автоматическое улучшение умений',
        IS_IMPROVING_SKILLS_TIMER_RESULT: `Умения героев улучшены <span style="color: Lime;">{skillPointsSpent}</span> раз
          <br> Следующее улучшение умений через <span style="color:Lime;"> 25 </span> минут`,
        LR_LUCKY_ROAD:'Дорога удачи',
        LR_LUCKY_ROAD_TITLE:'Потратить "Монеты удачи"',
        LR_NO_EVENT: 'Ивент не активен',
        LR_LUCKY_ROAD_RESULT_MESSAGE: `Потрачено "Монет удачи": <span style="color:Lime;"> {counter} </span>`,
        LR_LUCKY_ROAD_RESULT:
          `<br><div class="PopUp_text" style="text-align: left;"> Изумруды: <span style="color:Lime;"> {starMoney} </span> </div>
          <div class="PopUp_text" style="text-align: left;">Энергия: <span style="color:Lime;"> {stamina} </span></div>
          <div class="PopUp_text" style="text-align: left;">Стихийный катализатор: <span style="color:Lime;"> {elementalCatalyst} </span></div>
          <div class="PopUp_text" style="text-align: left;">Первородный катализатор: <span style="color:Lime;"> {primalCatalyst} </span></div>
          <div class="PopUp_text" style="text-align: left;">Золото: <span style="color:Lime;"> {gold} </span></div>
          <div class="PopUp_text" style="text-align: left;">Зелье титана: <span style="color:Lime;"> {titanPotion} </span></div>
          <div class="PopUp_text" style="text-align: left;">Камни облика титана: <span style="color:Lime;"> {titanSkinStone} </span></div>
          <div class="PopUp_text" style="text-align: left;">Сферы артефактов титанов: <span style="color:Lime;"> {titanArtifactSphere} </span></div>
          <div class="PopUp_text" style="text-align: left;">Сферы призыва титанов: <span style="color:Lime;"> {summoningSphere} </span></div>
          <div class="PopUp_text" style="text-align: left;">Сундук артефактных печатей: <span style="color:Lime;"> {artifactSealChest} </span></div>
          <div class="PopUp_text" style="text-align: left;">Сундук артефактных корон: <span style="color:Lime;"> {artifactCrownChest} </span></div>
          <div class="PopUp_text" style="text-align: left;">Стихийная артефактная эссенция: <span style="color:Lime;"> {essenceOfTheElements} </span></div>
          <div class="PopUp_text" style="text-align: left;">Монеты турнира стихий: <span style="color:Lime;"> {elementalTournamentCoin} </span></div>`,
        LR_LUCKY_ROAD_PROGRESS: `Потрачено "Монет удачи": <span style="color:Lime;"> {counter} </span> / {numberOfExchanges}`,
        LR_NOT_ENOUGH_COINS: '<span style="font-size: 30px;">Нет монет</span><br>',
        AC_IMPROVE_CASTLE: 'Улучшить замок',
        AC_IMPROVE_CASTLE_TITLE: 'Улучшить замок в территории завоеваний',
        AC_HAVE_COINS: `Имеем монет превосходства: <span style="color:Lime;"> {haveCoins} </span>`,
        AC_NEED_TO_SPEND_COINS: `<br> Для выполнения заданий осталось потратить: <span style="color:Lime;"> {remainingCoinsToSpend} </span>`,
        AC_TASKS_COMPLETED: `<br> <span style="color:Lime;"> Задания на трату монет выполнены </span>`,
        AC_INCORRECT_VALUE: 'Некорректное значение',
        AC_CLAN_CASTLE_UPGRADE: 'Потрачено "Монет превосходства": <span style="color:Lime;"> {spendCoins} </span>',
        AC_WHEEL_OF_WISHES: 'Колесо желаний',
        AC_WHEEL_OF_WISHES_TITLE: 'Крутить "Колесо желаний" в событии "Желание судьбы"',
        LR_WHEEL_OF_WISHES_PROGRESS: `Потрачено "Монет желаний": <span style="color:Lime;"> {counter} </span> / {numberOfExchanges}`,
        LR_WHEEL_OF_WISHES_RESULT_MESSAGE: `Потратили "Монеты желаний": <span style="color:Lime;"> {wishCoincounter} </span>
        <br> Получили "Печати судьбы": <span style="color:Lime;"> {SealOfFateCounter} </span>`,
        TR_TITAN_RESOURCES: 'Ресурсы титанов',
        TR_TITAN_RESOURCES_TITLE: 'Посмотреть, сколько необходимо ресурсов для улучшения титанов',
        TR_HAVE_NO_TITANS: 'У вас нет титанов',
        TR_SELECT_TITANS: 'Выберите титанов',
        TR_ALL_TITANS: `<span style="font-size: 27px;"> Выбрано титанов: <span style="color:green;">{numberOfTitans}</span> <br> Ресурс: <span style="color:LightSeaGreen;"> необходимо </span> / <span style="color:green;"> имеем </span> / разница </span>`,
        TR_ALL_TITANS_NEED_TITAN_POTIONS: `Зелье титанов: <span style="color: LightSeaGreen;">{needTitanPotion}</span> / <span style="color:{color};">{haveTitanPotion}</span> / {difference}`,
        TR_ALL_TITANS_NEED_ARTIFACT_ESSENCE: `<br> Артефактная эссенция: <span style="color:LightSeaGreen;">{needArtifactEssence}</span>  / <span style="color:{color};">{haveArtifactEssence}</span> / {difference}`,
        TR_ALL_TITANS_NEED_GOLD: `<br> Золото: <span style="color:LightSeaGreen;"> {needGold}</span> / <span style="color:{color};"> {haveGold} </span> / {difference}`,
        TR_ALL_TITANS_NEED_SKIN_STONES: `<br> Камни облика (доступные облики): <span style="color:LightSeaGreen;">{needSkinStones}</span>  / <span style="color:{color};">{haveSkinStones}</span> / {difference}`,
        TR_ALL_TITANS_NEED_SKIN_STONES_ALL_SKINS: `<br>Доступные + платные облики: <span style="color:LightSeaGreen;">{needSkinStonesAllSkins}</span>  / <span style="color:{color};">{haveSkinStones}</span> / {difference}`,
        TR_TITAN_LEVEL: `Титан <span style="color:green;"> {titanLevel} </span> ур.`,
        TR_NEED_TITAN_POTIONS: ` Зелий до 130: <span style="color:LightSeaGreen;">{needTitanPotion}</span>`,
        TR_ARTIFACT_LEVEL_0: `Оружие - <span style="color:green;"> {artifactLevel} </span> ур.`,
        TR_ARTIFACT_LEVEL_1: `Корона - <span style="color:green;"> {artifactLevel} </span> ур.`,
        TR_ARTIFACT_LEVEL_2: `Печать - <span style="color:green;"> {artifactLevel} </span> ур.`,
        TR_NEED_ARTIFACT_ESSENCE: ` Эссенции до 130: <span style="color:LightSeaGreen;">{needArtifactEssence}</span>`,
        TR_NEED_GOLD: ` Золота до 130: <span style="color:LightSeaGreen;"> {needGold}</span>`,
        TR_SKIN_LEVEL: ` - <span style="color:green;"> {skinLevel} </span> ур.`,
        TR_BUY_SKIN: `<span style="color:red;"> - за бабосики - </span>`,
        TR_NEED_SKIN_STONES: ` Камней до 60: <span style="color:LightSeaGreen;"> {costUpgradingSkin}</span>`,
        TR_SELECT_ALL_TITANS: `<span style="color:green;"> Все имеющиеся титаны </span>`,
        TR_SELECT_ALL_TITANS_TITLE: `Показать информацию для всех имеющихся титанов`,
        PU_PET_UPGRADE: `Улучшить питомца`,
        PU_PET_UPGRADE_TITLE: `Одеть и улучшить камни, повысить уровень у выбранного питомца`,
        PU_SHOULD_UPGRADE_LEVEL: `Повысить уровень`,
        PU_SHOULD_UPGRADE_LEVEL_TITLE: `Разрешить скрипту автоматически повышать уровень питомца за зелья`,
        PU_SHOULD_PROMOTE_RANK: `Повысить ранг`,
        PU_SHOULD_PROMOTE_RANK_TITLE: `Разрешить скрипту эволюционировать питомца и повышать его цвет, когда все слоты заполнены`,
        PU_SHOULD_EQUIP_GEARS: `Одевать камни`,
        PU_SHOULD_EQUIP_GEARS_TITLE: `Разрешить скрипту автоматически вставлять имеющиеся камни снаряжения в пустые слоты`,
        PU_SHOULD_BUY_GEARS: `Покупать камни`,
        PU_SHOULD_BUY_GEARS_TITLE: `Разрешить скрипту докупать недостающие камни экипировки за частицы хаоса`,
        PU_NO_PETS_AVAILABLE: `Все ваши питомцы уже достигли максимального уровня, ранга и лимита прокачки камней, или на аккаунте отсутствуют питомцы`,
        PU_UPGRADE_START: `Улучшение питомца: <span style="color:Lime; font-weight:bold;"> {petName} </span><br>`,
        PU_LEVEL_UPGRADE: `<span style="color:DeepSkyBlue; font-weight:bold;"> Повышение уровня </span><br>`,
        PU_UNKNOWN_ERROR: `<span style="color:red; font-weight:bold;">Произошла непредвиденная ошибка! Скрипт остановлен </span><br>`,
        PU_GEAR_UPGRADE: `<span style="color:DeepSkyBlue; font-weight:bold;"> Улучшение камней </span> <br>`,
        PU_LEVEL_UPGRADE_SUCCESS_TO: `Уровень питомца повышен до <span style="color:Lime; font-weight:bold;"> {level} </span><br>`,
        PU_LEVEL_UPGRADE_MAX: `<span style="color:Lime; font-weight:bold;"> Питомец максимального уровня </span><br>`,
        PU_LEVEL_UPGRADE_FAIL: `<span style="color:red;">Уровень не повысили.</span> Не хватает зелий питомца <br>`,
        PU_LEVEL_UPGRADE_SKIPPED: `<span style="color:Yellow; font-weight:bold;"> Повышение уровня питомца отключено в настройках </span><br>`,
        PU_GEAR_ALREADY_EQUIPPED: `Камень в слот №<span style="color:Lime;">{slotNumber}</span> уже установлен`,
        PU_GEAR_OPERATIONS_FORBIDDEN: `Камень в слоте №<span style="color:Lime;">{slotNumber}</span> <span style="color:red;"> отсутствует </span> <span style="color:Yellow; font-weight:bold;"> В настройках запрещено одевать и покупать</span> <br>`,
        PU_GEAR_BUY_FORBIDDEN: `Камня для слота №<span style="color:Lime;">{slotNumber}</span> <span style="color:red;"> нет в наличии </span> <span style="color:Yellow; font-weight:bold;">. В настройках запрещено покупать</span> <br>`,
        PU_GEAR_INSERT_SUCCESS: `<span style="color:Lime;"> Вставили </span> камень в слот #<span style="color:Lime;">{slotNumber}</span>`,
        PU_GEAR_BUY_AND_INSERT: `<span style="color:Fuchsia;"> Купили </span> камень и в слот #<span style="color:Lime;">{slotNumber}</span>`,
        PU_GEAR_LACK_OF_CHAOS: `<span style="color:red;"> Пропускаем </span> слот #<span style="color:Lime;">{slotNumber}</span>: Нет камня и не хватает частиц для покупки <br>`,
        PU_GEAR_LEVEL_LOCKED: `Слот #<span style="color:Lime;">{slotNumber}</span> <span style="color:red;"> заблокирован</span>: Требуется {petLevel} ур. питомца<br>`,
        PU_GEAR_ALREADY_MAX_LEVEL: ` и улучшен до максимального уровня: <span style="color:Gold; font-weight:bold;"> {maxGearLevel} </span><br>`,
        PU_GEAR_UPGRADE_SUCCESS: `. Улучшили до <span style="color:Lime;"> {currentGearLevel} </span> / {maxGearLevel} ур.<br>`,
        PU_GEAR_LACK_OF_RESOURCES: `. <span style="color:red;">Для улучшения не хватает золота или частиц</span><br>`,
        PU_GEAR_PROMOTE_SUCCESS: `Цвет питомца повышен до <span style="color: {color}; font-weight:bold;">{colorName}</span><br>`,
        PU_GEAR_PROMOTE_SKIPPED: `<span style="color:Yellow; font-weight:bold;"> Все слоты полные, но повышение ранга отключено в настройках </span><br>`,
        PU_PET_COLOR: `Текущий цвет питомца <span style="color: {color}; font-weight:bold;">{colorName}</span><br>`,
        PU_UPGRADE_FINISH: `<span style="color:Lime; font-weight:bold;"> Улучшение питомца завершено </span>`,
        PU_SELECT_PET: `Выберите питомца`,
        PU_BUTTON_GO: `Начать`,
        PU_GEAR_BUY_UNAVAILABLE: `<span style="color:red;"> Пропускаем </span> слот #<span style="color:Lime;">{slotNumber}</span>. Камня нет в наличии,а покупка не доступна <br>`,
        PU_SHOULD_UPGRADE_GEARS: `Улучшать камни`,
        PU_SHOULD_UPGRADE_GEARS_TITLE: `Разрешить скрипту автоматически повышать уровень установленных камней за частицы хаоса`,
        PU_UPGRADE_GEARS_SKIPPED: `. Улучшать <span style="color:red;"> запрещено</span>. Текущий уровень: <span style="color:Lime;"> {currentGearLevel} </span> / {maxGearLevel}<br>`,
        PU_NO_ACTIONS_SELECTED: `<span style="color:red; font-weight:bold;">Не выбрано ни одного действия для улучшения питомца </span>`,
        IS_SELECT_ALL_HEROES: `<span style="color:green;"> Все имеющиеся герои </span>`,
        IS_SELECT_ALL_HEROES_TITLE: `Улучшать навыки всем имеющиемся героям`,

    };

    i18nLangData['ru'] = Object.assign(i18nLangData['ru'], i18nLangDataRu);

    document.addEventListener('DOMContentLoaded', () => {
        const style = document.createElement('style');
        style.innerText = `.scriptMenu_otherButton {width: 114px;}`;
        document.head.appendChild(style);
    });

    const taskMan = new HWHClasses.TaskManager();

    //Для включения / отключения графики
    let buttonState = null;
    let graphicsEnabled = true;
    let doNotShowAgain = false;
    const buttonStateString = localStorage.getItem('buttonState');
    if (buttonStateString) {
        try {
            buttonState = JSON.parse(buttonStateString);
            graphicsEnabled = buttonState.graphicsEnabled;
            doNotShowAgain = buttonState.doNotShowAgain;
        } catch (e) {
            console.error(e);
            graphicsEnabled = true;
            doNotShowAgain = false;
        }
    }

    //Выключить графику при старте игры
    if (!graphicsEnabled) {
        turnOffGraphics();
    }

    //Список расширений
    let versionHWHBestDungeonExt = '0.0.23';
    if (extintionsList) {
        for (let ext of extintionsList) {
            if (ext.name == 'HWHBestDungeonExt') {
                versionHWHBestDungeonExt = ext.ver;
            }
        }
    }

    let automaticSkillImprovement = false;
    let automaticSkillImprovementTimer = false;
    Events.on('startGame', () => {
        //Для включения / выключения автоматического улучшения умений
        automaticSkillImprovement = getSaveVal('automaticSkillImprovement', false);
        automaticSkillImprovementTimer = getSaveVal('automaticSkillImprovementTimer', false);
        //console.log("automaticSkillImprovement", automaticSkillImprovement);
        //console.log("automaticSkillImprovementTimer", automaticSkillImprovementTimer);
        if (automaticSkillImprovement) {
            if (automaticSkillImprovementTimer) {
                startHourlySkillImprovement();
            } else {
               automaticallyImproveHeroesSkills();
            }
        }
    });

    //Определение активных ивентов
    Events.on('startGame', () => {
        const activeEvents = Object.values(lib.data.specialQuestEvent.type).filter(event => isQuestActive(event));

        console.log(activeEvents);
        //Дорога удачи
        if (activeEvents.find((e) => e.localeKey == "LIB_SPECIAL_QUEST_EVENT_NAME_199")){
            othersPopupButtons.push({
                get msg() {
                    return I18N('LR_LUCKY_ROAD');
                },
                get title() {
                    return I18N('LR_LUCKY_ROAD_TITLE');
                },
                result:async function () {
                    await onClickLuckyRoad();
                },
                color: 'pink',
            });
        }
        //Улучшить замок (территория завоеваний и территория титанов)
        if (activeEvents.find((e) => e.localeKey == "LIB_SPECIAL_QUEST_EVENT_NAME_476" || e.localeKey == "LIB_SPECIAL_QUEST_EVENT_NAME_667")){
            othersPopupButtons.push({
                get msg() {
                    return I18N('AC_IMPROVE_CASTLE');
                },
                get title() {
                    return I18N('AC_IMPROVE_CASTLE_TITLE');
                },
                result:async function () {
                    await onClickImproveCastle(activeEvents);
                },
                color: 'pink',
            });
        }
        //Колесо желаний в событии "Желание судьбы"
        if (activeEvents.find((e) => e.localeKey == "LIB_SPECIAL_QUEST_EVENT_NAME_668")){
            othersPopupButtons.push({
                get msg() {
                    return I18N('AC_WHEEL_OF_WISHES');
                },
                get title() {
                    return I18N('AC_WHEEL_OF_WISHES_TITLE');
                },
                result:async function () {
                    await onClickWheelOfWishes();
                },
                color: 'pink',
            });
        }
    });

    //Замена кнопки "Разное"
    buttons['doOthers'] = {
        isCombine: true,
        combineList: [
            {
                get name() {
                    return I18N('OTHERS');
                },
                get title() {
                    return I18N('OTHERS_TITLE');
                },
                onClick: async function () {
                    await makeListOfButtons();
                },
                classes: ['scriptMenu_otherButton']
            },
            {
                get name() {
                    if (graphicsEnabled) {
                        if (compareVersions(scriptInfo.version, '2.400') >= 0 && compareVersions(versionHWHBestDungeonExt, '0.0.23') >= 0) {
                            return I18N('HB_GRAPHICS_SWITCH_OFF');
                        }
                        return '<span style="color: Lime; font-size: 25px;">⏻</span>';
                    }
                    if (compareVersions(scriptInfo.version, '2.400') >= 0 && compareVersions(versionHWHBestDungeonExt, '0.0.23') >= 0) {
                        return I18N('HB_GRAPHICS_SWITCH_ON');
                    }
                    return '<span style="color: Silver; font-size: 25px;">⏻</span>';
                },
                get title() {
                    if (graphicsEnabled) {
                        return I18N('HB_GRAPHICS_SWITCH_OFF_TITLE');
                    }
                    return I18N('HB_GRAPHICS_SWITCH_ON_TITLE');
                },
                onClick: async function () {
                    await onClicGraphicsSwitchButton();
                }
            },
        ],
    };

    //Добавить кнопки в Разное
    othersPopupButtons.unshift({
        get msg() {
            if (compareVersions(scriptInfo.version, '2.400') >= 0) {
                return I18N('HB_OTHERS_SETTINGS');
            }
            return '<span style="color: White; font-size: 28px;">⚙</span>';
        },
        get title() {
            return I18N('HB_OTHERS_SETTINGS_TITLE');
        },
        result:async function () {
            await onClickSettings();
        },
        color: 'blue',
    });

    othersPopupButtons.push({
        get msg() {
            return I18N('IS_IMPROVING_SKILLS');
        },
        get title() {
            return I18N('IS_IMPROVING_SKILLS_TITLE');
        },
        result:async function () {
			await onClickImprovingSkillss();
		},
		color: 'pink',
	});

    othersPopupButtons.push({
        get msg() {
            return I18N('TR_TITAN_RESOURCES');
        },
        get title() {
            return I18N('TR_TITAN_RESOURCES_TITLE');
        },
        result:async function () {
            await onClickTitanResources();
        },
        color: 'pink',
    });

    othersPopupButtons.push({
        get msg() {
            return I18N('PU_PET_UPGRADE');
        },
        get title() {
            return I18N('PU_PET_UPGRADE_TITLE');
        },
        result:async function () {
            await onClickPetUpgrade();
        },
        color: 'pink',
    });

    async function startHourlySkillImprovement() {
        let stopTheTimer = await automaticallyImproveHeroesSkills();
        if (stopTheTimer) {
            console.log("Улучшение умений по времени остановлено после первого раза");
            return;
        }
        taskMan.addTask({
            id: 'IS_hourlySkillImprovement',
            desc: 'Прокачка навыков, каждые 25 минут',
            execute: async () => {
                stopTheTimer = await automaticallyImproveHeroesSkills();
                if (stopTheTimer) {
                    console.log("Улучшение умений по времени остановлено после срабатывания таймера");
                    taskMan.removeTaskById('IS_hourlySkillImprovement')
                }
            },
            executeAt: 1500, // 25 минут
            repeat: true,
        });
    }

    async function onClickPetUpgrade(){
        let message = '';
        let gearMessage = '';
        const petUpgrade = await getPetUpgradeSettings();

        if (petUpgrade === 'cancel'){
            return returnToOtherButtonMenu();
        }

        const petUpgradeSettings = petUpgrade.settings;
        let pet = petUpgrade.pet;
        const petId = petUpgradeSettings.petId;

        message += I18N('PU_UPGRADE_START', {petName: cheats.translate(`LIB_HERO_NAME_${petId}`)})
        setProgress(message, false);

        const inventoryGet = await Caller.send('inventoryGet');
        let petPotion = inventoryGet.consumable?.[85] ?? 0;
        let chaosParticle = inventoryGet.consumable?.[86] ?? 0;
        const userInfo = await Caller.send('userGetInfo');
        let gold = userInfo.gold;
        const userLevel = userInfo.level;
        let petGear = inventoryGet.petGear ?? {};
        const libPet = Object.values(lib.data.hero).find((e) => e.id === petId);
        const libPetGear = Object.values(lib.data.inventoryItem.petGear);
        const libPetLevels = Object.values(lib.data.level.pet);
        const maxXp = libPetLevels.at(-1).exp;

        //Улучшить уровень
        if (petUpgradeSettings.shouldUpgradeLevel) {
            message += I18N('PU_LEVEL_UPGRADE');
            setProgress(message, false);
            if (pet.xp >= maxXp || pet.level >= userLevel) {
                message += (I18N('PU_LEVEL_UPGRADE_MAX'));
            } else if (petPotion <= 0) {
                message += (I18N('PU_LEVEL_UPGRADE_FAIL'));
            } else {
                const totalPotentialXp = pet.xp + petPotion;
                const affordableLevels = libPetLevels.filter(record => record.exp <= totalPotentialXp);
                const targetLevelRecord = affordableLevels.at(-1);
                if (targetLevelRecord && targetLevelRecord.level > pet.level) {
                    const xpCappedUserLevel = libPetLevels.find(e => e.level == userLevel).exp;
                    const xpLeverRecord = targetLevelRecord.exp;
                    const targetXp = Math.min(xpCappedUserLevel, xpLeverRecord);
                    const amount = targetXp - pet.xp;
                    try {
                        await Caller.send({
                            name: "consumableUsePetXp",
                            args: { amount: amount, libId: 85, petId: petId }
                        });
                        // Обновляем данные питомца
                        pet.xp = targetXp;
                        pet.level = libPetLevels.find(e => e.exp == pet.xp).level;
                        petPotion -= amount;

                        message += (I18N('PU_LEVEL_UPGRADE_SUCCESS_TO', { level: pet.level }));
                    } catch (error) {
                        setProgress(I18N('PU_UNKNOWN_ERROR'), false);
                        console.error(error);
                        return;
                    }
                } else {
                    message += (I18N('PU_LEVEL_UPGRADE_FAIL'));
                }
            }
        } else {
            message += (I18N('PU_LEVEL_UPGRADE_SKIPPED'));
        }

        setProgress(message, false);
        await new Promise((e) => setTimeout(e, 1000));
        message += (I18N('PU_GEAR_UPGRADE'));

        //Одевание камней и повышение уровня
        while (chaosParticle > 0 && gold > 0) {
            gearMessage = '';
            let colorInfo = getPetColorConfig(pet.color);
            gearMessage += I18N('PU_PET_COLOR', {color: colorInfo.color, colorName: colorInfo.name});

            const currentColor = pet.color;
            const colorConfig = libPet.color[currentColor];

            const requiredGears = colorConfig.items;
            let resourcesExhausted = false;

            for (let i = 0; i < 6; i++) {
                setProgress(message + gearMessage, false);
                await new Promise((e) => setTimeout(e, 300));

                const requiredGearId = requiredGears[i];
                let isEquipped = pet.slots.hasOwnProperty(i);

                if (isEquipped) {
                    gearMessage += I18N('PU_GEAR_ALREADY_EQUIPPED', {slotNumber: (i + 1)});
                }

                const gearLib = libPetGear.find(g => g.id === requiredGearId);
                if (!gearLib) {
                    continue;
                }
                //Одевание/покупка камней
                if (!isEquipped) {
                    if (pet.level < (gearLib.petLevel ?? 0)) {
                        gearMessage += I18N('PU_GEAR_LEVEL_LOCKED', {slotNumber: (i + 1), petLevel: gearLib.petLevel});
                        continue;
                    }

                    if (!petUpgradeSettings.shouldEquipGears && !petUpgradeSettings.shouldBuyGears) {
                        gearMessage += I18N('PU_GEAR_OPERATIONS_FORBIDDEN', {slotNumber: (i + 1)});
                        continue;
                    }

                    if ((petGear[requiredGearId] && petGear[requiredGearId] > 0) && petUpgradeSettings.shouldEquipGears) {
                        try {
                            await Caller.send({ name: "pet_insertItem", args: { petId: petId, slot: i, useUnlock: false } });
                            petGear[requiredGearId]--;
                            pet.slots[i] = 1;
                            gearMessage += I18N('PU_GEAR_INSERT_SUCCESS', { slotNumber: (i + 1) });
                        } catch (error) {
                            setProgress(I18N('PU_UNKNOWN_ERROR'), false);
                            console.error(error);
                            return;
                        }
                    }

                    else {
                        if (!petUpgradeSettings.shouldBuyGears) {
                            gearMessage += I18N('PU_GEAR_BUY_FORBIDDEN', { slotNumber: (i + 1) });
                            continue;
                        }

                        const buyPriceChaos = gearLib.unlockCost?.consumable?.["86"] ?? 0;
                        if (chaosParticle >= buyPriceChaos) {
                            try {
                                await Caller.send({ name: "pet_insertItem", args: { petId: petId, slot: i, useUnlock: true } });
                                chaosParticle -= buyPriceChaos;
                                pet.slots[i] = 1;
                                gearMessage += I18N('PU_GEAR_BUY_AND_INSERT', { slotNumber: (i + 1) });
                            } catch (error) {
                                gearMessage += I18N('PU_GEAR_BUY_UNAVAILABLE', { slotNumber: (i + 1) });
                                console.error(error);
                            }
                        } else {
                            gearMessage += I18N('PU_GEAR_LACK_OF_CHAOS', { slotNumber: (i + 1) });
                            resourcesExhausted = true;
                            continue;
                        }
                    }
                }

                //Улучшение камней
                if (pet.slots.hasOwnProperty(i)) {
                    const currentGearLevel = pet.slots[i];
                    const maxGearLevel = gearLib.levels2.consumableCost.length + 1;

                    if (currentGearLevel >= maxGearLevel) {
                        gearMessage += I18N('PU_GEAR_ALREADY_MAX_LEVEL', {maxGearLevel: maxGearLevel});
                        continue;
                    }
                    if (!petUpgradeSettings.shouldUpgradeGears) {
                        gearMessage += I18N('PU_UPGRADE_GEARS_SKIPPED', {currentGearLevel: pet.slots[i], maxGearLevel: maxGearLevel});
                        continue;
                    }

                    const maxPossibleUpgrades = maxGearLevel - currentGearLevel;
                    const singleCostChaos = gearLib.levels2.consumableCost[0];
                    const singleCostGold = gearLib.levels2.costGold[0];

                    const affordableByChaos = Math.floor(chaosParticle / singleCostChaos);
                    const affordableByGold = Math.floor(gold / singleCostGold);

                    const levelsToUpgrade = Math.min(maxPossibleUpgrades, affordableByChaos, affordableByGold);

                    if (levelsToUpgrade > 0) {
                        let slotCalls = [];
                        for (let up = 0; up < levelsToUpgrade; up++) {
                            slotCalls.push({ name: "pet_levelUpItem", args: { paid: false, petId: petId, slot: i } });
                        }

                        try {
                            await Caller.send(slotCalls);
                            chaosParticle -= singleCostChaos * levelsToUpgrade;
                            gold -= singleCostGold * levelsToUpgrade;

                            pet.slots[i] = currentGearLevel + levelsToUpgrade;
                            gearMessage += I18N('PU_GEAR_UPGRADE_SUCCESS', {currentGearLevel: pet.slots[i], maxGearLevel: maxGearLevel});
                        } catch (error) {
                            setProgress(I18N('PU_UNKNOWN_ERROR'), false);
                            console.error(error);
                            return;
                        }
                    } else if (maxPossibleUpgrades > 0) {
                        gearMessage += I18N('PU_GEAR_LACK_OF_RESOURCES');
                        resourcesExhausted = true;
                    }
                }
            }
            //Повышение ранга
            const isReadyForPromote = checkPetReadyForPromote(pet, libPet, libPetGear);

            if (isReadyForPromote) {
                if (petUpgradeSettings.shouldPromoteRank) {
                    try {
                        await Caller.send({ name: "pet_promote", args: { petId: petId } });

                        const availablePets = await Caller.send('pet_getAll');
                        pet = availablePets.find((e) => e.id == petId);

                        colorInfo = getPetColorConfig(pet.color);
                        gearMessage += I18N('PU_GEAR_PROMOTE_SUCCESS', { color: colorInfo.color, colorName: colorInfo.name });
                    } catch (error) {
                        setProgress(I18N('PU_UNKNOWN_ERROR'), false);
                        console.error(error);
                        return;
                    }
                } else {
                    gearMessage += I18N('PU_GEAR_PROMOTE_SKIPPED');
                    break;
                }
            }
            setProgress(message + gearMessage, false);
            await new Promise((e) => setTimeout(e, 1000));
            if (!isReadyForPromote || resourcesExhausted) {
                break;
            }
        }
        setProgress(message + gearMessage + I18N('PU_UPGRADE_FINISH'), false, hideProgress);
    }

    function checkPetReadyForPromote(pet, libPet, libPetGear) {
        const nextColorConfig = libPet.color[pet.color + 1];
        if (!nextColorConfig) return false;

        const colorConfig = libPet.color[pet.color];
        if (!colorConfig) return false;

        const requiredGears = colorConfig.items;

        for (let i = 0; i < 6; i++) {
            if (!pet.slots.hasOwnProperty(i)) return false;

            const requiredGearId = requiredGears[i];
            const gearLib = libPetGear.find(g => g.id === requiredGearId);
            if (!gearLib) return false;

            const maxGearLevel = gearLib.levels2.consumableCost.length + 1;
            const currentGearLevel = pet.slots[i];

            if (currentGearLevel < maxGearLevel) return false;
        }
        return true;
    }

    function getPetColorConfig(colorId) {
        if (!getPetColorConfig.cache) {
            const colorConfigMap = [
                { baseId: 1, count: 1, color: 'graphite' },
                { baseId: 2, count: 2, color: 'green' },
                { baseId: 4, count: 3, color: 'blue' },
                { baseId: 7, count: 4, color: 'violet' }
            ];

            const generatedColors = colorConfigMap.reduce((acc, { baseId, count, color }) => {
                for (let i = 0; i < count; i++) {
                    const id = baseId + i;
                    const suffix = i > 0 ? ` + ${i}` : '';
                    acc[id] = {
                        name: cheats.translate(`LIB_ENUM_HEROCOLOR_${baseId}`) + suffix,
                        color: color
                    };
                }
                return acc;
            }, {});
            generatedColors[11] = {
                name: cheats.translate('UI_UNAVAILABLE'),
                color: 'brown'
            };

            getPetColorConfig.cache = generatedColors;
        }
        return getPetColorConfig.cache[colorId] || { name: 'Unknown', color: 'graphite' };
    }

    function isValidPetUpgradeSettings(data) {
        if (!data || typeof data !== 'object' || Array.isArray(data)) {
            return false;
        }
        const hasValidPetId = typeof data.petId === 'number';
        const hasValidLevel = typeof data.shouldUpgradeLevel === 'boolean';
        const hasValidEquip = typeof data.shouldEquipGears === 'boolean';
        const hasValidBuy = typeof data.shouldBuyGears === 'boolean';
        const hasValidUpgrade = typeof data.shouldUpgradeGears === 'boolean';
        const hasValidRank = typeof data.shouldPromoteRank === 'boolean';

        return hasValidPetId && hasValidLevel && hasValidEquip && hasValidBuy && hasValidUpgrade && hasValidRank;
    }


    async function getPetUpgradeSettings() {
         const availablePets = (await Caller.send('pet_getAll')).filter(pet =>
                                                                       (pet.level ?? 0) < 130 ||
                                                                       (pet.color ?? 0) < 10 ||
                                                                       (pet.slots?.[0] ?? 0) < 25 ||
                                                                       (pet.slots?.[1] ?? 0) < 50 ||
                                                                       (pet.slots?.[2] ?? 0) < 50 ||
                                                                       (pet.slots?.[3] ?? 0) < 25 ||
                                                                       (pet.slots?.[4] ?? 0) < 50 ||
                                                                       (pet.slots?.[5] ?? 0) < 50
                                                                      );

        if (availablePets.length == 0){
            await popup.confirm(I18N('PU_NO_PETS_AVAILABLE'));
            return false;
        }
        //Получаем сохраненные данные
        let petUpgradeSettings = null;
        let savedPetUpgradeSettings = getSaveVal('pu_petUpgradeSettings', {});
        if (isValidPetUpgradeSettings(savedPetUpgradeSettings)) {
            petUpgradeSettings = savedPetUpgradeSettings;
        } else {
            petUpgradeSettings = {
                petId: 0,
                shouldUpgradeLevel: true,
                shouldEquipGears: true,
                shouldBuyGears: true,
                shouldUpgradeGears: true,
                shouldPromoteRank: true,
            };
        }

        let chekSettings = [];
        for (const [key, value] of Object.entries(petUpgradeSettings)) {
            if (key === 'petId') continue;

            const snakeCaseKey = key.replace(/([A-Z])/g, "_\$1").toUpperCase();
            const labelKey = `PU_${snakeCaseKey}`;
            const titleKey = `PU_${snakeCaseKey}_TITLE`;

            chekSettings.push({
                name: key,
                label: `<span style="color:green;"> ${I18N(labelKey)}</span>`,
                title: I18N(titleKey),
                checked: value,
            });
        }

        let pets = [];
        for (let pet of availablePets) {
            pets.push({
                name:pet.id,
                label: cheats.translate(`LIB_HERO_NAME_${pet.id}`),
                checked: pet.id == petUpgradeSettings.petId,
                radio: 'pets',
            });
        }
        pets.sort((a, b) => a.label.localeCompare(b.label));
        if (!pets.some(p => p.checked)){
            pets[0].checked = true;
        }
        chekSettings.push(...pets);
        let isConfigInvalid = true;
        let taskList = [];
        while (isConfigInvalid){
            let answer = await popup.confirm(
                I18N('PU_SELECT_PET'),
                [
                    { msg: I18N('PU_BUTTON_GO'), result: true, color: 'green' },
                    { msg: I18N('BTN_CANCEL'), result: false, isCancel: true, color: 'red' },
                ],
                chekSettings
            );

            if (!answer) {
                return 'cancel';
            }

            taskList = popup.getCheckBoxes();

            const hasAnyAction = taskList.some(item =>
                                               petUpgradeSettings.hasOwnProperty(item.name) &&
                                               item.name !== 'petId' &&
                                               item.checked === true
                                              );

            if (hasAnyAction) {
                isConfigInvalid = false;
            } else {
                await popup.confirm (I18N('PU_NO_ACTIONS_SELECTED'));
            }
        }

        for (const item of taskList) {
            if (petUpgradeSettings.hasOwnProperty(item.name) && item.name !== 'petId') {
                petUpgradeSettings[item.name] = item.checked;
                continue;
            }
            if (!isNaN(item.name) && item.checked === true) {
                petUpgradeSettings.petId = Number(item.name);
            }
        }
        setSaveVal('pu_petUpgradeSettings', petUpgradeSettings);
        const currentPet = availablePets.find(p => p.id === petUpgradeSettings.petId);
        return {
            settings: petUpgradeSettings,
            pet: currentPet
        };
    }

    async function onClickTitanResources() {
        const titans = await selectTitanss();
        if (!titans){
            return returnToOtherButtonMenu();
        }
        let needTitanPotion = 0;
        let needArtifactEssence = 0;
        let needGold = 0;
        let needSkinStones = 0;
        let needSkinStonesBuySkins = 0;

        const maxXp = 1009660;
        let message = '';

        const inventoryGet = await Caller.send('inventoryGet');
        const userGetInfo = await Caller.send('userGetInfo');

        let haveTitanPotion = inventoryGet.consumable?.[20] ?? 0;;
        let haveArtifactEssence = inventoryGet.consumable?.[53] ?? 0;
        let haveGold = userGetInfo?.gold ?? 0;
        let haveSkinStones = inventoryGet.coin?.[24] ?? 0;

        const titanLib = lib.getData('titan');
        const artTitanLib = lib.getData('titanArtifact');
        const skinTitanLib = Object.values(lib.data.skin).filter(e => e.heroId >= 4000 && e.heroId < 5000);

        let lang = '';
        if (typeof NXFlashVars !== 'undefined') {
            lang = NXFlashVars.interface_lang
        }
        if (!lang) {
            lang = (navigator.language || navigator.userLanguage).substr(0, 2);
        }
        if (lang != 'ru'){
            lang = 'en';
        }

        const formatter = new Intl.NumberFormat(lang, { notation: 'compact', maximumFractionDigits: 1 });
        const formatNum = (val) => formatter.format(val);
        for (let titan of titans) {
            let color = titan.id >= 4050 ? 'Fuchsia'
            : titan.id >= 4040 ? 'Khaki'
            : titan.id >= 4030 ? 'DimGray'
            : titan.id >= 4020 ? 'Green'
            : titan.id >= 4010 ? 'red'
            : titan.id >= 4000 ? 'DodgerBlue'
            : '#FFFFFF';

            message += `<br><div class="PopUp_text" style="color: ${color}; text-align: center; font-size: 27px;">${cheats.translate(`LIB_HERO_NAME_${titan.id}`)}</div>`;

            if (titan.xp >= maxXp) {
                message += `<div class="PopUp_text" style="text-align: left;">${I18N('TR_TITAN_LEVEL', {titanLevel: titan.level})}</div>`;
            } else {
                const diff = maxXp - titan.xp;
                needTitanPotion += diff;
                message += `<div class="PopUp_text" style="text-align: left;">${I18N('TR_TITAN_LEVEL', {titanLevel: titan.level}) + I18N('TR_NEED_TITAN_POTIONS', {needTitanPotion: formatNum(diff)})}</div>`;
            }

            for (let slotId in titan.artifacts) {
                const titanInfo = titanLib[titan.id];
                const art = titan.artifacts[slotId];
                const level = art.level;
                const artifactId = titanInfo.artifacts[slotId];
                const artInfo = artTitanLib.id[artifactId];

                let text = I18N(`TR_ARTIFACT_LEVEL_${slotId}`, {artifactNumber: (Number(slotId) + 1), artifactLevel: art.star > 0 ? level : 0});
                if (level >= 130) {
                    message += `<div class="PopUp_text" style="text-align: left;">${text}</div>`;
                    continue;
                }

                if (artTitanLib.type[artInfo.type].levels[level].cost.consumable){
                    let artifactsEss = 0;
                    for( let lvl = level+1; lvl <= 130; lvl++){
                        artifactsEss += artTitanLib.type[artInfo.type].levels[lvl].cost.consumable[53];
                    }
                    needArtifactEssence += artifactsEss;
                    text += I18N('TR_NEED_ARTIFACT_ESSENCE', {needArtifactEssence: formatNum(artifactsEss)});
                }
                if (artTitanLib.type[artInfo.type].levels[level].cost.gold){
                    let artifactsGold = 0;
                    for( let lvl = level+1; lvl <= 130; lvl++){
                        artifactsGold += artTitanLib.type[artInfo.type].levels[lvl].cost.gold;
                    }
                    needGold += artifactsGold;
                    text += I18N('TR_NEED_GOLD', {needGold: formatNum(artifactsGold)});
                }
                message += `<div class="PopUp_text" style="text-align: left;">${text}</div>`;
            }
            const skins = skinTitanLib.filter(e => e.heroId == titan.id );
            for (let skin of skins) {
                const skinLevel = titan.skins?.[skin.id] ?? 0;
                const isSkinAvailable = skin.lockedUntil?.full ? isAvailable(skin.lockedUntil.full) : true;
                let costUpgradingSkin = 0;
                for( let lvl = skinLevel+1; lvl <= 60; lvl++){
                    costUpgradingSkin += skin.statData.levels[lvl].cost.coin[24];
                }
                isSkinAvailable ? needSkinStones += costUpgradingSkin : needSkinStonesBuySkins += costUpgradingSkin;

                message += `<div class="PopUp_text" style="text-align: left;">${cheats.translate(skin.localeKey) +
                    ((isSkinAvailable || skinLevel > 0) ? I18N('TR_SKIN_LEVEL', {skinLevel: skinLevel}) : I18N('TR_BUY_SKIN')) +
                    (costUpgradingSkin > 0 ? I18N('TR_NEED_SKIN_STONES', { costUpgradingSkin: formatNum(costUpgradingSkin)}) : "")}</div>`;
            }
            message += `<br>`;
        }
        let needSkinStonesAllSkins = needSkinStonesBuySkins + needSkinStones; //center
        const tooMuchGold = lang == 'ru' ? 'много' : 'too much';

        let message_2 = `<br><div class="PopUp_text" style=" text-align: left;">
        ${
            I18N('TR_ALL_TITANS_NEED_TITAN_POTIONS', {
                needTitanPotion: formatNum(needTitanPotion),
                haveTitanPotion: formatNum(haveTitanPotion),
                color: needTitanPotion > haveTitanPotion ? 'red' : 'green',
                difference: formatNum(haveTitanPotion - needTitanPotion)
            }) +
            I18N('TR_ALL_TITANS_NEED_ARTIFACT_ESSENCE', {
                needArtifactEssence: formatNum(needArtifactEssence),
                haveArtifactEssence: formatNum(haveArtifactEssence),
                color: needArtifactEssence > haveArtifactEssence ? 'red' : 'green',
                difference: formatNum(haveArtifactEssence - needArtifactEssence)
            }) +
            I18N('TR_ALL_TITANS_NEED_GOLD', {
                needGold: formatNum(needGold),
                haveGold: (haveGold - needGold) >= 1_000_000_000 ? tooMuchGold : formatNum(haveGold),
                color: needGold > haveGold ? 'red' : 'green',
                difference: (haveGold - needGold) >= 1_000_000_000 ? tooMuchGold : formatNum(haveGold - needGold)
            }) +
            I18N('TR_ALL_TITANS_NEED_SKIN_STONES', {
                needSkinStones: formatNum(needSkinStones),
                haveSkinStones: formatNum(haveSkinStones),
                color: needSkinStones > haveSkinStones ? 'red' : 'green',
                difference: formatNum(haveSkinStones - needSkinStones)
            }) +
            I18N('TR_ALL_TITANS_NEED_SKIN_STONES_ALL_SKINS', {
                needSkinStonesAllSkins: formatNum(needSkinStonesAllSkins),
                haveSkinStones: formatNum(haveSkinStones),
                color: haveSkinStones - needSkinStonesAllSkins < 0 ? 'red' : 'green',
                difference: formatNum(haveSkinStones - needSkinStonesAllSkins)
            })
        }</div>`;

        await popup.customPopup(async (complete) => {
            popup.custom.insertAdjacentHTML(
                'beforeend',
                (message_2 + message)
            );
            popup.setMsgText(I18N('TR_ALL_TITANS', {numberOfTitans: titans.length}));
            popup.addButton({ isClose: true }, () => {
                complete(false);
                popup.hide();
            });
            popup.show();
        });
    }

    async function onClickImproveCastle(activeEvents) {
        let clanCastle_getInfo = await Caller.send('clanDomination_getCastleInfo');
        if (clanCastle_getInfo == null){
            confShow(I18N('LR_NO_EVENT'));
            return;
        }

        const activeEventQuestChains = activeEvents
        .filter(event => {
            const isValidLocale = event.localeKey === "LIB_SPECIAL_QUEST_EVENT_NAME_476" || event.localeKey === "LIB_SPECIAL_QUEST_EVENT_NAME_667";
            return isValidLocale;
        })
        .flatMap(event => event.questChains);
        console.log(activeEventQuestChains);

        const eventQuests = Object.values(lib.data.quest.special)
        .filter((quest) => (quest.translationMethod == "SpendSuperiorityCoins" || quest.translationMethod == "resourceSpentTypeId")
                && activeEventQuestChains.includes(Number(quest.eventChainId)));
        console.log(eventQuests);

        const maxCoinsToSpendQuest = eventQuests.reduce((max, item) => (item.farmCondition?.amount || 0) > (max.farmCondition?.amount || 0) ? item : max );
        const coinId = Number(maxCoinsToSpendQuest.farmCondition.eventFunc.args.id);
        const maxCoinsToSpend = Number(maxCoinsToSpendQuest.farmCondition.amount);
        const coinsToSpendQuestId = Number(maxCoinsToSpendQuest.id);

        const inventoryGet = await Caller.send('inventoryGet');
        const haveCoins = inventoryGet.coin?.[coinId] ?? 0;
        console.log(haveCoins);
        if (haveCoins == 0){
            confShow(I18N('LR_NOT_ENOUGH_COINS'));
            return;
        }

        const allQuests = await Caller.send('questGetAll');
        const quest = allQuests.find((quest) => quest.id == coinsToSpendQuestId);
        const remainingCoinsToSpend = (quest?.progress < maxCoinsToSpend) ? maxCoinsToSpend - quest.progress : 0;

        const defaultSpendCoins = (remainingCoinsToSpend == 0 || haveCoins < remainingCoinsToSpend) ? haveCoins : remainingCoinsToSpend;

        const needToSpend = remainingCoinsToSpend > 0 ? I18N('AC_NEED_TO_SPEND_COINS', { remainingCoinsToSpend }) : I18N('AC_TASKS_COMPLETED');
        let message = I18N('AC_HAVE_COINS', {haveCoins}) + needToSpend;
        let spendCoins = 0;
        while (true){
            spendCoins = +(await popup.confirm(message, [
                {
                    msg: `${I18N('AC_IMPROVE_CASTLE')}`,
                    isInput: true,
                    placeholder: '0',
                    default: defaultSpendCoins,
                    color: 'green'
                },
                {
                    msg: I18N('BTN_CANCEL'),
                    result: 0,
                    color: 'red'
                },
            ]));

            if (spendCoins == 0) {
                console.log("Отмена");
                return;
            }
            if (!spendCoins || spendCoins < 0 || spendCoins > haveCoins) {
                await popup.confirm(I18N('AC_INCORRECT_VALUE'));
                continue;
            }
            break;
        }
        await Caller.send({name:'clanDomination_castleUpgrade', args: {amount: spendCoins, optionId: 1}});
        setProgress(I18N('AC_CLAN_CASTLE_UPGRADE', {spendCoins}), true, hideProgress);
    }

    async function onClickWheelOfWishes() {
        const wishCoinId_1 = 1118;
        const wishCoinId_2 = 1097;

        const sealOfFateCoinId_1 = 1119;
        const sealOfFateCoinId_2 = 1098;

        await coinsFarm(wishCoinId_1);
        await coinsFarm(wishCoinId_2);
        let inventoryGet = await Caller.send('inventoryGet');

        let wishCoin = inventoryGet.coin?.[wishCoinId_1] ? inventoryGet.coin[wishCoinId_1] :
        inventoryGet.coin?.[wishCoinId_2] ? inventoryGet.coin[wishCoinId_2] : 0;

        const sealOfFateCoinStart = inventoryGet.coin?.[sealOfFateCoinId_1] ? inventoryGet.coin[sealOfFateCoinId_1] :
        inventoryGet.coin?.[sealOfFateCoinId_2] ? inventoryGet.coin[sealOfFateCoinId_2] : 0;

        if (wishCoin == 0){
            confShow(I18N('LR_NOT_ENOUGH_COINS'));
            return;
        }
        let wishCoinCounter = wishCoin;
        let numberOfExchanges = wishCoin;
        let counter = 0;
        while (wishCoin > 0) {
            counter++;
            await Caller.send({name: 'wheelOfFortune_spin', args: {count: 1}});
            setProgress(I18N('LR_WHEEL_OF_WISHES_PROGRESS', {counter: counter, numberOfExchanges: numberOfExchanges }), false, hideProgress);
            wishCoin--;
            await new Promise((e) => setTimeout(e, 200));
        }
        await new Promise((e) => setTimeout(e, 2000));
        setProgress("", true);
        inventoryGet = await Caller.send('inventoryGet');
        const sealOfFateCoinFinish = inventoryGet.coin?.[sealOfFateCoinId_1] ? inventoryGet.coin[sealOfFateCoinId_1] :
        inventoryGet.coin?.[sealOfFateCoinId_2] ? inventoryGet.coin[sealOfFateCoinId_2] : 0;

        await popup.confirm(I18N('LR_WHEEL_OF_WISHES_RESULT_MESSAGE', {wishCoincounter: wishCoinCounter, sealOfFateCounter:(sealOfFateCoinFinish - sealOfFateCoinStart)}));
        if ((sealOfFateCoinFinish - sealOfFateCoinStart) > 0){
            cheats.refreshGame();
        }
    }

    async function onClickLuckyRoad() {
        const coinId = 59;
        let lineGacha_getInfo = await Caller.send('lineGacha_getInfo');
        if (lineGacha_getInfo == null){
            confShow(I18N('LR_NO_EVENT'));
            return;
        }
        let roadId = lineGacha_getInfo.gachaId;
        await coinsFarm(coinId);
        let inventoryGet = await Caller.send('inventoryGet');
        let luckyCoin = inventoryGet.coin?.[coinId] ?? 0;
        if (luckyCoin == 0){
            confShow(I18N('LR_NOT_ENOUGH_COINS'));
            return;
        }

        //Сферы призыва титанов
        let summoningSphereStart = inventoryGet.coin?.[13] ?? 0;
        //Камень облика титана
        let titanSkinStoneStart = inventoryGet.coin?.[24] ?? 0;
        //Монеты турнира стихий
        let elementalTournamentCoinStart = inventoryGet.coin?.[18] ?? 0;
        //Стихийный катализатор
        let elementalCatalystStart = inventoryGet.coin?.[1084] ?? 0;
        //Первородный катализатор
        let primalCatalystStart = inventoryGet.coin?.[1085] ?? 0;

        //Сферы артефактов титанов
        let titanArtifactSphereStart = inventoryGet.consumable?.[55] ?? 0;
        //Зелье титана
        let titanPotionStart = inventoryGet.consumable?.[20] ?? 0;
        //Сундук артефактных печатей
        let artifactSealChestStart = inventoryGet.consumable?.[71] ?? 0;
        //Сундук артефактных корон
        let artifactCrownChestStart = inventoryGet.consumable?.[70] ?? 0;
        //Стихийная артефактная эссенция
        let essenceOfTheElementsStart = inventoryGet.consumable?.[53] ?? 0;

        let userGetInfo = await Caller.send('userGetInfo');
        let starMoneyStart = userGetInfo?.starMoney ?? 0;
        let goldStart = userGetInfo?.gold ?? 0;
        let staminaStart = userGetInfo?.refillable[0]?.amount ?? 0;
        let luckyCoinCounter = 0;
        let numberOfExchanges = 0;
        let counter = 0;
        let cycle = true;
        while (cycle) {
            numberOfExchanges += luckyCoin;
            while (luckyCoin > 0) {
                if (luckyCoin >= 10){
                    counter += 10;
                    await Caller.send({name: 'lineGacha_rollReward', args: {id: roadId, multiple: true}});
                    setProgress(I18N('LR_LUCKY_ROAD_PROGRESS', {counter: counter, numberOfExchanges: numberOfExchanges }), false, hideProgress);
                    luckyCoin -= 10;
                    luckyCoinCounter += 10;
                    await new Promise((e) => setTimeout(e, 1000));
                } else {
                    counter++;
                    await Caller.send({name: 'lineGacha_rollReward', args: {id: roadId, multiple: false}});
                    setProgress(I18N('LR_LUCKY_ROAD_PROGRESS', {counter: counter, numberOfExchanges: numberOfExchanges }), false, hideProgress);
                    luckyCoin--;
                    luckyCoinCounter++;
                    await new Promise((e) => setTimeout(e, 200));
                }
            }
            await coinsFarm(coinId);
            inventoryGet = await Caller.send('inventoryGet');
            luckyCoin = inventoryGet.coin?.[coinId] ?? 0;
            if (luckyCoin == 0) {
                cycle = false;
                break;
            }
        }
        //Сферы призыва титанов
        let summoningSphereEnd = inventoryGet.coin?.[13] ?? 0;
        //Камень облика титана
        let titanSkinStoneEnd = inventoryGet.coin?.[24] ?? 0;
        //Монеты турнира стихий
        let elementalTournamentCoinEnd = inventoryGet.coin?.[18] ?? 0;
        //Стихийный катализатор
        let elementalCatalystEnd = inventoryGet.coin?.[1084] ?? 0;
        //Первородный катализатор
        let primalCatalystEnd = inventoryGet.coin?.[1085] ?? 0;

        //Сферы артефактов титанов
        let titanArtifactSphereEnd = inventoryGet.consumable?.[55] ?? 0;
        //Зелье титана
        let titanPotionEnd = inventoryGet.consumable?.[20] ?? 0;
        //Сундук артефактных печатей
        let artifactSealChestEnd = inventoryGet.consumable?.[71] ?? 0;
        //Сундук артефактных корон
        let artifactCrownChestEnd = inventoryGet.consumable?.[70] ?? 0;
        //Стихийная артефактная эссенция
        let essenceOfTheElementsEnd = inventoryGet.consumable?.[53] ?? 0;

        userGetInfo = await Caller.send('userGetInfo');
        let starMoneyEnd = userGetInfo?.starMoney ?? 0;
        let goldEnd = userGetInfo?.gold ?? 0;
        let staminaEnd = userGetInfo?.refillable[0]?.amount ?? 0;

        setProgress("", true);
        await popup.customPopup(async (complete) => {
            popup.custom.insertAdjacentHTML(
                'beforeend',
                I18N('LR_LUCKY_ROAD_RESULT', {
                    starMoney: starMoneyEnd-starMoneyStart,
                    stamina: Math.round((staminaEnd - staminaStart)/100)*100,
                    elementalCatalyst: elementalCatalystEnd - elementalCatalystStart,
                    primalCatalyst: primalCatalystEnd - primalCatalystStart,
                    gold: goldEnd - goldStart,
                    titanPotion: titanPotionEnd - titanPotionStart,
                    titanSkinStone: titanSkinStoneEnd - titanSkinStoneStart,
                    titanArtifactSphere: titanArtifactSphereEnd - titanArtifactSphereStart,
                    summoningSphere: summoningSphereEnd - summoningSphereStart,
                    artifactSealChest: artifactSealChestEnd - artifactSealChestStart,
                    artifactCrownChest: artifactCrownChestEnd - artifactCrownChestStart,
                    essenceOfTheElements: essenceOfTheElementsEnd - essenceOfTheElementsStart,
                    elementalTournamentCoin: elementalTournamentCoinEnd - elementalTournamentCoinStart
                }));
            popup.setMsgText(I18N('LR_LUCKY_ROAD_RESULT_MESSAGE', {counter: luckyCoinCounter}));
            popup.addButton({ isClose: true }, () => {
                complete(false);
                popup.hide();
            });
            popup.show();
        });
        cheats.refreshGame();
    }

    async function onClickSettings() {
        let colorMainButtons = getSaveVal('colorMainButtons', false);
        let color = 'green';
        if (colorMainButtons) {
            color = colorMainButtons;
        }
        const popupButtons = [
            {
                get msg() {
                    return I18N('HIDE_BUTTONS');
                },
                get title() {
                    return I18N('HIDE_BUTTONS_TITLE');
                },
                result: async function () {
                    await selectButtons();
                },
                color: color,
            },
            {
                get msg() {
                    return I18N('HB_BUTTON_COLOR');
                },
                get title() {
                    return I18N('HB_BUTTON_COLOR_TITLE');
                },
                result: async function () {
                    await selectColor();
                },
                color: color,
            },
        ];
        popupButtons.push({
            result:async function () {
                await returnToOtherButtonMenu();
            },
            isClose: true,
        });

        const answer = await popup.confirm(`${I18N('HB_OTHERS_SETTINGS_MESSAGE')}`, popupButtons);
        if (typeof answer === 'function') {
            answer();
        }
    };

    async function onClickImprovingSkillss() {
        automaticSkillImprovement = getSaveVal('automaticSkillImprovement', false);
        let colorButton = 'green';
        if (!automaticSkillImprovement) {
            colorButton = 'graphite';
        }
        automaticSkillImprovementTimer = getSaveVal('automaticSkillImprovementTimer', false);
        let timerButtonColor = 'green';
        if (!automaticSkillImprovementTimer) {
            timerButtonColor = 'graphite';
        }
        const popupButtons = [
            {
                get msg() {
                    if (automaticSkillImprovement) {
                        return I18N('IS_TURN_OFF_SKILL_IMPROVEMENT');
                    }
                    return I18N('IS_TURN_ON_SKILL_IMPROVEMENT');
                },
                get title() {
                    if (automaticSkillImprovement) {
                        return I18N('IS_TURN_OFF_SKILL_IMPROVEMENT_TITLE');
                    }
                    return I18N('IS_TURN_ON_SKILL_IMPROVEMENT_TITLE');
                },
                result: async function () {
                    let msg = '';
                    //Выключить автоматическое улучшение, если оно включено
                    if (automaticSkillImprovement) {
                        automaticSkillImprovement = false;
                        msg = I18N('IS_TURN_OFF_SKILL_IMPROVEMENT_MESSAGE');
                    } else {
                        //Включить автоматическое улучшение, если оно выключено
                        automaticSkillImprovement = true;
                        msg = I18N('IS_TURN_ON_SKILL_IMPROVEMENT_MESSAGE');
                    }
                    setSaveVal('automaticSkillImprovement', automaticSkillImprovement);
                    //confShow(msg);
                    returnToImprovingSkillssMenu();
                    return;
                },
                color: colorButton,
            },
            {
                get msg() {
                    if (automaticSkillImprovementTimer) {
                        return I18N('IS_TURN_OFF_TIMER');
                    }
                    return I18N('IS_TURN_ON_TIMER');
                },
                get title() {
                    if (automaticSkillImprovementTimer) {
                        return I18N('IS_TURN_OFF_TIMER_TITLE');
                    }
                    return I18N('IS_TURN_ON_TIMER_TITLE');
                },
                result: async function () {
                    let msg = '';
                    //Выключить автоматическое улучшение, если оно включено
                    if (automaticSkillImprovementTimer) {
                        automaticSkillImprovementTimer = false;
                        msg = I18N('IS_TURN_OFF_TIMER_MESSAGE');
                    } else {
                        //Включить автоматическое улучшение, если оно выключено
                        automaticSkillImprovementTimer = true;
                        msg = I18N('IS_TURN_ON_TIMER_MESSAGE');
                    }
                    setSaveVal('automaticSkillImprovementTimer', automaticSkillImprovementTimer);
                    //confShow(msg);
                    returnToImprovingSkillssMenu();
                    return;
                },
                color: timerButtonColor,
            },
            {
                get msg() {
                    return I18N('IS_HEROES');
                },
                get title() {
                    return I18N('IS_HEROES_TITLE');
                },
                result: async function () {
                    await selectHeroes();
                },
                //color: 'blue',
            },
        ];
        popupButtons.push({ result: false, isClose: true });
        const answer = await popup.confirm(`${I18N('IS_IMPROVING_SKILLS_MESSAGE')}`, popupButtons);
        if (typeof answer === 'function') {
            answer();
        }
    };

    function isQuestActive(questEvent, now = new Date()) {
        const dates = questEvent.requirement?.questEventDates;
        if (!dates) return false;

        const start = new Date(`${dates.startDate}T02:00:00Z`);
        const end = new Date(`${dates.endDate}T02:00:00Z`);
        return start <= now && now <= end;
    }

    function returnToImprovingSkillssMenu() {
        onClickImprovingSkillss();
    }

    async function automaticallyImproveHeroesSkills() {
        let stopTheTimer = false;

        let selectedHeroIdsForImprovement = getSaveVal('selectedHeroIdsForImprovement', []);

        let selectAllHeroes = getSaveVal('IS_selectAllHeroes', false);

        if(typeof selectAllHeroes === 'boolean' && selectAllHeroes == true){
            let heroes = await getAllHeroesWithoutMaxSkills();
            let newListHeroIds = [];
            for (let hero of heroes) {
                newListHeroIds.push({
                    id: hero.id,
                    name: cheats.translate(`LIB_HERO_NAME_${hero.id}`),
                });
            }
            newListHeroIds = newListHeroIds.sort((a, b) => a.name.localeCompare(b.name));
            selectedHeroIdsForImprovement = newListHeroIds.map(h => h.id);
        }

        console.log("selectedHeroIdsForImprovement");
        console.log(selectedHeroIdsForImprovement);

        if (selectedHeroIdsForImprovement.length == 0) {
            confShow(I18N('IS_NO_HEROES_SELECTED'));
            stopTheTimer = true;
            return stopTheTimer;
        }
        const [heroes, user] = await Caller.send(['heroGetAll', 'userGetInfo']);
        let skillPoints = user.refillable[1].amount;
        let skillPointsStart = skillPoints;
        let gold = user.gold;
        let notEnoughGold = false;
        if (skillPoints < 3) {
            stopTheTimer = false;
            return stopTheTimer;
        }
        /**
		 * color - 1 (белый) открывает 1 умение
		 * color - 2 (зеленый) открывает 2 умение
		 * color - 4 (синий) открывает 3 умение
		 * color - 7 (фиолетовый) открывает 4 умение
		 */
        const colors = [1, 2, 4, 7];
        for (let heroId of selectedHeroIdsForImprovement) {
            if (skillPoints == 0 || notEnoughGold) {
                break;
            }
            let skills = getHeroSkills(Number(heroId));
            let heroLvl = heroes[heroId].level;
            let heroColor = heroes[heroId].color;
            for (let skill of skills) {
                let skillLvl = heroes[heroId].skills[skill];
                if (heroColor < colors[skills.indexOf(skill)] || skillPoints == 0 || notEnoughGold) {
                    break;
                }
                if (skillLvl == heroLvl) {
                    continue;
                }
                let calls = [];
                while (skillPoints > 0){
                    if (skillLvl == heroLvl) {
                        break;
                    }
                    let nextLevelSkillCost = lib.data.level.skillLevelCost[skillLvl+1].tierCost[1];
                    if (gold > nextLevelSkillCost) {
                        calls.push({name: 'heroUpgradeSkill', args: {heroId: heroId, skill: skills.indexOf(skill)+1}});
                        gold -= nextLevelSkillCost;
                        skillLvl ++;
                        skillPoints --;
                    } else {
                        notEnoughGold = true;
                        break;
                    }
                }
                if (calls.length >= 1) {
                    await Caller.send(calls);
                }
            }
        }
        if (skillPoints < skillPointsStart) {
            await new Promise((e) => setTimeout(e, 4000));
            if (automaticSkillImprovementTimer) {
                setProgress(I18N('IS_IMPROVING_SKILLS_TIMER_RESULT', {skillPointsSpent: skillPointsStart - skillPoints}), false, hideProgress);
                console.log("%cУмений героев улучшено / Hero skills have been improved: " + (skillPointsStart - skillPoints), "color: red; font-weight: bold;");
            } else {
                setProgress(I18N('IS_IMPROVING_SKILLS_RESULT', {skillPointsSpent: skillPointsStart - skillPoints}), false, hideProgress);
                console.log("%cУмений героев улучшено / Hero skills have been improved: " + (skillPointsStart - skillPoints), "color: red; font-weight: bold;");
            }
        }
        if (notEnoughGold) {
            confShow(I18N('IS_NOT_ENOUGH_GOLD'));
            stopTheTimer = true;
            return stopTheTimer;
        }
        if (skillPoints > 0) {
            confShow(I18N('IS_SKILLS_IMPROVED_TO_MAXIMUM_LEVEL'));
            stopTheTimer = true;
            return stopTheTimer;
        }
    }

    async function returnToOtherButtonMenu() {
        await makeListOfButtons();
    }

    async function returnToOtherSettingsMenu() {
        await onClickSettings();
    }

    async function makeListOfButtons() {
        let colorMainButtons = getSaveVal('colorMainButtons', false);
        let changeColorExtensionButtons = getSaveVal('changeColorExtensionButtons', false);
        let hideSelectedButtons = getSaveVal('hideSelectedButtons', false);
        let buttonLanguage = getSaveVal('buttonLanguage', false);

        let changedGameLanguage = false;
        if (buttonLanguage != I18N('HIDE_BUTTONS')) {
            changedGameLanguage = true;
        }
        //Сохранение списка цветов кнопок "по умолчанию"
        let othersPopupButtonsColors = [];
        for (let button of othersPopupButtons) {
            othersPopupButtonsColors.push(button.color);
        }

        let newOthersPopupButtons = othersPopupButtons;
        if (hideSelectedButtons && !changedGameLanguage) {
            for (let button of hideSelectedButtons) {
                if (button.checked == true) {
                    newOthersPopupButtons = newOthersPopupButtons.filter((e) => e.msg != button.name);
                }
            }
        }

        //Смена цвета кнопок
        let othersPopupButtonsName = ['GET_ENERGY', 'ITEM_EXCHANGE','BUY_SOULS','BUY_FOR_GOLD','BUY_OUTLAND','CLAN_STAT','EPIC_BRAWL',
                                      'ARTIFACTS_UPGRADE','SKINS_UPGRADE','SEASON_REWARD','SELL_HERO_SOULS','CHANGE_MAP','HERO_POWER', 'SEERGAME'];
        let color = '';
        if (colorMainButtons && !changeColorExtensionButtons) {
            color = colorMainButtons;
            for (let button of newOthersPopupButtons) {
                for (let buttonName of othersPopupButtonsName) {
                    if (button.msg == I18N(buttonName)){
                        button.color = color;
                    }
                }
            }
        }
        if (colorMainButtons && changeColorExtensionButtons) {
            color = colorMainButtons;
            for (let button of newOthersPopupButtons) {
                button.color = color;
            }
        }
        newOthersPopupButtons.push({ result: false, isClose: true });

        const answer = await popup.confirm(`${I18N('CHOOSE_ACTION')}:`, newOthersPopupButtons);
        if (typeof answer === 'function') {
            answer();
        }
        //Возвращение цвета кнопкам "по умолчанию"
        for (let i = 0; i < othersPopupButtons.length; i++) {
            othersPopupButtons[i].color = othersPopupButtonsColors[i]
        }
    }

    async function selectButtons() {
        let hideSelectedButtons = getSaveVal('hideSelectedButtons', false);
        let buttonLanguage = getSaveVal('buttonLanguage', false);

        let changedGameLanguage = false;
        if (buttonLanguage != I18N('HIDE_BUTTONS')) {
            changedGameLanguage = true;
        }

        //Пересобираем список чекбоксов
        if (hideSelectedButtons && !changedGameLanguage){
            let newSelectedButtons = [];
            for (let button of othersPopupButtons) {
                if (!button.result || button.title == I18N('HB_OTHERS_SETTINGS_TITLE')) {
                    continue;
                }
                let newButton = true;
                for (let b of hideSelectedButtons) {
                    if (button.msg == b.name) {
                        newSelectedButtons.push({
                            name:button.msg,
                            label: button.msg,
                            title: button.title,
                            checked: b.checked,
                        });
                        newButton = false;
                        break;
                    }
                }
                if (newButton) {
                    newSelectedButtons.push({
                        name:button.msg,
                        label: button.msg,
                        title: button.title,
                        checked: false,
                    });
                }
            }
            hideSelectedButtons = newSelectedButtons;
        }

        //Впервые собираем или пересобираем все чекбоксы если изменен язык игры
        if (!hideSelectedButtons || changedGameLanguage){
            hideSelectedButtons = [];
            for (let button of othersPopupButtons) {
                if (!button.result || button.title == I18N('HB_OTHERS_SETTINGS_TITLE')) {
                    continue;
                }
                hideSelectedButtons.push({
                    name:button.msg,
                    label: button.msg,
                    title: button.title,
                    checked: false,
                });
            }
        }

        let answer = await popup.confirm(
            I18N('HB_SELECT_BUTTONS'),
            [
                { msg: I18N('HB_APPLY'), result: true, color: 'green' },
                { msg: I18N('BTN_CANCEL'), result: false, isCancel: true, color: 'red' },
            ],
            hideSelectedButtons
        );
        if (!answer) {
            await returnToOtherSettingsMenu();
            return;
        }
        const taskList = popup.getCheckBoxes();
        for (let button of taskList) {
            hideSelectedButtons[taskList.indexOf(button)].checked = button.checked;
        }

        setSaveVal('hideSelectedButtons', hideSelectedButtons);
        setSaveVal('buttonLanguage', I18N('HIDE_BUTTONS'));

        await returnToOtherButtonMenu();
    }

    async function onClicGraphicsSwitchButton() {
        //Если галочка "не показывать это" не выбрана
        if (!doNotShowAgain) {
            //Показать предупреждающее окно
            let result = await showWarningWindow();
            if(!result) {
                return;
            }
        }
        //Если графика включена, то выключаем
        if (graphicsEnabled) {
            graphicsEnabled = false;
            //Если выключена, то включаем
        } else {
            graphicsEnabled = true;
        }
        buttonState = {graphicsEnabled :graphicsEnabled, doNotShowAgain: doNotShowAgain};
        localStorage.setItem('buttonState', JSON.stringify(buttonState));
        //Перезагрузить игру
        location.reload();
    }

    async function showWarningWindow() {
        let checkboxDoNotShowAgain = [];
        checkboxDoNotShowAgain.push({
            name: I18N('HB_DO_NOT_SHOW_AGAIN'),
            label: I18N('HB_DO_NOT_SHOW_AGAIN'),
            checked: false,
        });
        let massege = '';
        if(graphicsEnabled)
        {
            massege = I18N('HB_GRAPHICS_SWITCH_OFF_MESSAGE')
        } else {
            massege = I18N('HB_GRAPHICS_SWITCH_ON_MESSAGE')
        }
        let answer = await popup.confirm(
            massege,
            [
                { msg: I18N('HB_APPLY'), result: true, color: 'green' },
                { msg: I18N('BTN_CANCEL'), result: false, isCancel: true, color: 'red' },
            ],
            checkboxDoNotShowAgain
        );
        if (!answer) {
            return false;
        }
        const taskList = popup.getCheckBoxes();
        for (let button of taskList) {
            if(button.checked) {
                doNotShowAgain = true;
            }
        }
        return true;
    }

    function turnOffGraphics(){
        // Контроль FPS
        const oldRequestAnimationFrame = this.requestAnimationFrame;
        this.requestAnimationFrame = async function (e) {
            const delay = 100000000;
            await new Promise((e) => setTimeout(e, delay));
        };
    }

    function compareVersions(version1, version2) {
        const v1 = version1.split('.').map(Number);
        const v2 = version2.split('.').map(Number);

        const maxLength = Math.max(v1.length, v2.length);

        for (let i = 0; i < maxLength; i++) {
            const num1 = v1[i] || 0;
            const num2 = v2[i] || 0;

            if (num1 > num2) return 1;
            if (num1 < num2) return -1;
        }

        return 0;
    }

    async function selectColor() {
        let colorMainButtons = getSaveVal('colorMainButtons', false);
        let changeColorExtensionButtons = getSaveVal('changeColorExtensionButtons', false);
        let buttonColors = ['green', 'brown', 'blue', 'violet', 'yellow', 'orange', 'indigo', 'pink', 'red', 'graphite'];
        let colors = [];
        colors.push({
            name: 'changeColorExtensionButtons',
            label: I18N('HB_CHANGE_COLOR_EXTENSION_BUTTONS'),
            checked: changeColorExtensionButtons,
        });
        for (let color of buttonColors) {
            colors.push({
                name: color,
                label: I18N('HB_COLOR_' + color.toUpperCase()),
                radio: 'colors',
                checked: color == colorMainButtons ? true : false,
            });
        }

        let answer = await popup.confirm(
            I18N('HB_BUTTON_COLOR_MESSAGE'),
            [
                { msg: I18N('HB_APPLY'), result: true, color: 'green' },
                { msg: I18N('BTN_CANCEL'), result: false, isCancel: true, color: 'red' },
            ],
            colors
        );
        if (!answer) {
            await returnToOtherSettingsMenu();
            return;
        }

        const taskList = popup.getCheckBoxes();
        changeColorExtensionButtons = taskList[0].checked;
        colorMainButtons = false;
        for (let color of taskList.slice(1)) {
            if (color.checked == true) {
                colorMainButtons = color.name;
                break;
            }
        }
        setSaveVal('colorMainButtons', colorMainButtons);
        setSaveVal('changeColorExtensionButtons', changeColorExtensionButtons);
        await returnToOtherButtonMenu();
    }

    async function selectHeroes() {
        let heroes = await getAllHeroesWithoutMaxSkills();
        if (heroes.length == 0) {
            //confShow(I18N('IS_HAVE_NO_HEROES'));
            await popup.confirm(I18N('IS_HAVE_NO_HEROES'));
            returnToImprovingSkillssMenu();
            return;
        }

        let selectAllHeroes = getSaveVal('IS_selectAllHeroes', false);
        if(typeof selectAllHeroes !== 'boolean'){
            selectAllHeroes = false;
        }

        let selectedHeroIdsForImprovement = getSaveVal('selectedHeroIdsForImprovement', []);
        if (!Array.isArray(selectedHeroIdsForImprovement)){
            selectedHeroIdsForImprovement = [];
        }
        selectedHeroIdsForImprovement = selectedHeroIdsForImprovement.map(Number);

        //console.log(selectedHeroIdsForImprovement);

        let newListHeroIds = [];

        newListHeroIds.push({
            name: 'selectAllHeroes',
            label: I18N('IS_SELECT_ALL_HEROES'),
            title: I18N('IS_SELECT_ALL_HEROES_TITLE'),
            checked: selectAllHeroes,
        });

        //Собираем список героев
        for (let hero of heroes) {
            newListHeroIds.push({
                name: hero.id,
                label: cheats.translate(`LIB_HERO_NAME_${hero.id}`),
                //title: button.title,
                checked: selectedHeroIdsForImprovement.includes(Number(hero.id)),
            });
        }

        //console.log(newListHeroIds);
        newListHeroIds = newListHeroIds.sort((a, b) => a.label.localeCompare(b.label));

        let answer = await popup.confirm(
            I18N('IS_SELECT_HEROES'),
            [
                { msg: I18N('HB_APPLY'), result: true, color: 'green' },
                { msg: I18N('BTN_CANCEL'), result: false, isCancel: true, color: 'red' },
            ],
            newListHeroIds
        );
        if (!answer) {
            returnToImprovingSkillssMenu();
            return;
        }
        const taskList = popup.getCheckBoxes();

        selectAllHeroes = taskList[0].checked;
        if (selectAllHeroes) {
            setSaveVal('IS_selectAllHeroes', selectAllHeroes);
            return returnToImprovingSkillssMenu();
        }

        selectedHeroIdsForImprovement = [];

        for (let hero of taskList) {
            if (hero.checked == true) {
                selectedHeroIdsForImprovement.push(Number(hero.name));
            }
        }

        setSaveVal('selectedHeroIdsForImprovement', selectedHeroIdsForImprovement);
        setSaveVal('IS_selectAllHeroes', selectAllHeroes);
        returnToImprovingSkillssMenu();
    }

    async function selectTitanss() {
        let titans = Object.values(await Caller.send('titanGetAll'));
        if (titans.length == 0) {
            await popup.confirm(I18N('TR_HAVE_NO_TITANS'));
            return false;
        }

        let selectAllTitans = getSaveVal('TR_SelectAllTitans', false);
        if(typeof selectAllTitans !== 'boolean'){
            selectAllTitans = false;
        }

        let selectedTitans = getSaveVal('TR_selectedTitans', []);
        if (!Array.isArray(selectedTitans)){
            selectedTitans = [];
        }
        let newListTitanIds = [];
        newListTitanIds.push({
            name: 'selectAllTitans',
            label: I18N('TR_SELECT_ALL_TITANS'),
            title: I18N('TR_SELECT_ALL_TITANS_TITLE'),
            checked: selectAllTitans,
        });
        for (let titan of titans) {
            let color = titan.id >= 4050 ? 'Fuchsia'
            : titan.id >= 4040 ? 'Khaki'
            : titan.id >= 4030 ? 'DimGray'
            : titan.id >= 4020 ? 'Green'
            : titan.id >= 4010 ? 'red'
            : titan.id >= 4000 ? 'DodgerBlue'
            : '#FFFFFF';
            newListTitanIds.push({
                name: titan.id,
                label: `<span style="color: ${color}; text-shadow: none;">${cheats.translate(`LIB_HERO_NAME_${titan.id}`)}</span>`,
                checked: selectedTitans.includes(Number(titan.id)),
            });
        }
        let answer = await popup.confirm(
            I18N('TR_SELECT_TITANS'),
            [
                { msg: I18N('HB_APPLY'), result: true, color: 'green' },
                { msg: I18N('BTN_CANCEL'), result: false, isCancel: true, color: 'red' },
            ],
            newListTitanIds
        );
        if (!answer) {
            return false;
        }
        const taskList = popup.getCheckBoxes();

        selectAllTitans = taskList[0].checked;
        if (selectAllTitans) {
            setSaveVal('TR_SelectAllTitans', selectAllTitans);
            return titans;
        }

        let newSelectedTitans = [];
        for (let titan of taskList) {
            if (titan.checked == true) {
                newSelectedTitans.push(Number(titan.name));
            }
        }
        setSaveVal('TR_SelectAllTitans', selectAllTitans);
        setSaveVal('TR_selectedTitans', newSelectedTitans);

        return titans.filter(titan => newSelectedTitans.includes(titan.id));
    }

    function parseUtcDate(str) {
        const [datePart, timePart] = str.split(' ');
        const [year, month, day] = datePart.split('-').map(Number);
        const [hours, minutes] = timePart.split(':').map(Number);
        return new Date(Date.UTC(year, month - 1, day, hours, minutes));
    }

    function isAvailable(str) {
        return Date.now() >= parseUtcDate(str).getTime();
    }

    async function getAllHeroesWithoutMaxSkills() {
        /**
		 * color - 1 (белый) открывает 1 умение
		 * color - 2 (зеленый) открывает 2 умение
		 * color - 4 (синий) открывает 3 умение
		 * color - 7 (фиолетовый) открывает 4 умение
		 */
        const colors = [1, 2, 4, 7];
        const skillLib = lib.getData('skill');

        let result = await Caller.send('heroGetAll');
        let heroGetAll = Object.values(result);
        let heroes = heroGetAll;
        for (let hero of heroGetAll) {
            const heroLvl = hero.level;
            const heroColor = hero.color;
            let allSkillsLvl = [];
            for (let skillId in hero.skills) {
                const tier = skillLib[skillId].tier;
                if (heroColor < colors[tier] || tier < 1 || tier > 4) {
                    continue;
                }
                allSkillsLvl.push(hero.skills[skillId]);
            }
            if (allSkillsLvl.length != 4){
                continue;
            }
            if (allSkillsLvl.every((e) => e == 130)){
                heroes = heroes.filter((e) => e.id != hero.id);
            }
        }
        //console.log(heroes);
        return heroes;
    }

    function getHeroSkills(heroId) {
        const skils = Object.values(lib.getData('skill'))
        .filter((e) => e.hero === heroId &&
                e.tier >= 1 &&
                e.tier <= 4 &&
                e.disabled == null
               ).sort((a, b) => a.tier - b.tier).map((e) => e.id);
        //console.log(skils);
        return skils;
    }

    async function coinsFarm(coinId) {
        const questGetAll = await Caller.send('questGetAll');
        const questsFarm = questGetAll.filter((e) => e.state == 2 && e.reward.coin?.[coinId]);
        let calls = [];
        for (let quest of questsFarm) {
            const questId = +quest.id;
            calls.push({ name: 'questFarm', args: { questId }});
        }
        if (calls.length >= 1) {
            await Caller.send(calls);
        }
    }

})();