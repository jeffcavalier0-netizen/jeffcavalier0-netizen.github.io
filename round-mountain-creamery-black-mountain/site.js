(function(){
window.mailTo=function(s,b,say){var u='mailto:sarah@roundmountaincreamery.com?subject='+encodeURIComponent(s)+'&body='+encodeURIComponent(b);window.LAST=u;if(say)say.textContent='Your email app should be open with everything filled in. Press send there.';if(!window.NOMAIL)location.href=u};
window.RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
// name, words on what is in it, what to do, uses, contains
window.CH=[
['Mild & Creamy','Plain goat cheese, gentle and smooth.','Our work horse. Crumble it on salad, stir it into a sauce or spread it on a bagel.',['salad','pasta','toast'],[],'#4a90d9'],
['Jazzed Goat','Soft and spreadable, with a feta kick.','Our own invention. Great on salads and pasta.',['salad','pasta'],[],'#35308a'],
['Delicious Dill','Dill, chives, lemon, ginger and garlic.','The one for parties and snacking.',['party'],['garlic'],'#5a9a2c'],
['From the Garden','Tomato, chives, carrot, green and red bell pepper, basil and olive oil.','A whole vegetable bed in a tub.',[],[],'#e0600f'],
['Smackin’ Garlic','Fresh chopped garlic and a little parsley.','A killer spread for a deli sandwich, and good on party snacks.',['sandwich','party'],['garlic'],'#b9772c'],
['Goat with a Kick','Mild & Creamy rolled in chipotle, lemon zest and chives.','She kicks. You were warned.',[],['heat'],'#b3261e'],
['Campfire Jalapeño','Jalapeños and garlic.','Put it in a grilled cheese sandwich. You can thank us later.',['sandwich'],['garlic','heat'],'#8f1d22'],
['Cran-Nut Zest','Cranberries, walnuts and garlic.','A treat in the fall.',[],['nuts','garlic'],'#a8231f'],
['Nutty Blueberry','Blueberries, pecans and a touch of lemon.','On toast, on a bagel, or straight off the spoon.',['toast'],['nuts'],'#4656ab'],
['The Bee’s Cheese','Black Mountain wildflower honey and red pepper flakes.','Sweet, with a little heat at the end.',[],['heat'],'#a98a05']];
})();
