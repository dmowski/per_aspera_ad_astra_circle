
function getRandomColor(a, b){
	/*var colors = [
		"rgba(255, 255, 69, 1)",
		"rgba(255, 214, 69, 1)",//#
		"rgba(255, 184, 69, 1)",
		"rgba(255, 151, 69, 1)",
		"rgba(255, 102, 69, 1)",
		"rgba(247, 83, 69, 1)",
		"rgba(229, 74, 69, 1)",
		"rgba(242, 81, 69, 1)",
		"rgba(214, 66, 69, 1)",
		"rgba(235, 77, 69, 1)",
		"rgba(205, 61, 69, 1)",
	];*/



	var colors = [
		"#46495c",
		"#2d384c",
		"#54566d",
		"#514755",
		"#24263f",
		"#41445d",
		"#464965",
		"#302e44",
		"#474d57",
		"#1f1729"

		
	];



/*


	var colors = [
		"#293f76",
		"#297673",
		"#297638",
		"#6e2976",
		"#784242",
		"#293f76",
		"#293f76",
		"#293f76",
		"#293f76",
		"#293f76",
		"#293f76",
	];*/

	if (a < 0) { a = 10;}	
	if (b > 95) { b = 95;}	


	a *=colors.length/100;
	b *=colors.length/100;




	return colors[Math.round(Math.random()*(b-a)+a)];
}




function getRandomBorderColor(a, b){

	var colors = [
		"rgba(255,255,255, 0.7)",
		"rgba(255,255,255, 0.1)",
		"rgba(255,255,255, 0.55)",
		"rgba(255,255,255, 0.6)",
		"rgba(255,255,255, 0.35)",
		"rgba(255,255,255, 0.3)",
		"rgba(255,255,255, 0.15)",
		"rgba(255,255,255, 0.1)",
		"rgba(255,255,255, 0.005)",
		"rgba(255,255,255, 0.0005)",
		"rgba(255,255,255, 0.0005)",

		"rgba(255,255,255, 0.0005)",
	];

	if (a < 0) { a = 10;}	
	if (b > 95) { b = 95;}	


	a *=colors.length/100;
	b *=colors.length/100;



	return colors[Math.round(Math.random()*(b-a)+a)];
}









