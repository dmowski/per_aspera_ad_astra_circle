
function get_col(){     return Col; }
function get_row(){	    return Row; }
function get_width(){   return Width; }
function get_height(){	return Height; }
function get_gotime(){  return go_time;}

function get_radius(){  
	if (radius) {
		return radius;
	} else {
		radius = get_width()/2;
		return get_radius();
	}
}

function get_center_x(){  return get_width()/2;}
function get_center_y(){  return get_height()/2;}



function  set_radius(z){  radius = z;}
function  set_gotime(z){  go_time = z;}
function  set_col(z){    Col = z; }
function  set_row(z){    Row = z;}
function  set_width(z){  Width = z; }
function  set_height(z){ Height = z;}






function create_field(block) {
	draw = SVG(block).size(get_width(), get_height());
};

function geterate_dots(){
	var Col = get_col();
	var Row = get_row();
	var Width = get_width();
	var Height = get_height();

	//Шаг по ширине и по высоте
	var hW = Math.floor(Width/Col);
	var hH = Math.floor(Height/Row); 

	//Масив точек
	for (var iX = 0; iX <= Col; iX++) {
		dot[iX] = {};
		for (var iY = 0; iY <= Row; iY++) {
			dot[iX][iY] = {
				'polygon':0,
				x:iX*hW,
				y:iY*hH
			};
		}
	}
}

function generate_objects(){
	var Col = get_col();
	var Row = get_row();

	for (var iX = 0; iX < Col; iX++) {
		var x = iX * 2;
	    obj[x] = {};
	    obj[x+1] = {};

		for (var iY = 0; iY < Row; iY++) {		
			var y = iY;
			obj[x][y] = {
				polygon: "",
				dot1: { "x": iX,   "y": iY   },
				dot2: { "x": iX+1, "y": iY   },
				dot3: {	"x": iX,   "y": iY+1 }
			};
			obj[x+1][y] = {
				polygon: "",
				dot1: { "x": iX+1, "y": iY   },
				dot2: {	"x": iX+1, "y": iY+1 },
				dot3: {	"x": iX,   "y": iY+1 }
			};
		}
	}
}


function obj_edit_polygon(x,y, polygon){
	obj[x][y]["polygon"] = polygon;
}

function obj_draw(x, y){
	var pl = get_obj_plot(x,y);
	
	var Col = get_col();
	var Row = get_row();
	var d = Math.abs( x - (Col*2-1)/2 );
	var pr = d / ((Col*2-1)/2);
	var dy = Math.abs( y - (Row)/2 );
	var pry = dy / (Row/2);

	var pr2 = 1 - Math.sqrt(pr*pr+pry*pry);
	pr = 1 - (pr+pry)/2;

	pr = (pr2 + pr) /2;
	pr *= 100;

	var p = draw
	.polygon()
	.plot(pl)

	.attr({
		"fill": getRandomColor(pr-40,pr),
		"stroke": getRandomBorderColor(pr-10,pr+10),
		//'stroke-width': 1,
	});

	obj_edit_polygon(x,y,p);
}



function obj_reload(x, y){
	var gotime = get_gotime();
	var pl     = get_obj_plot(x,y);

	obj[x][y]["polygon"].animate(gotime, '=').plot(pl);
}


function obj_all_draw(){
	var Col = get_col();
	var Row = get_row();
	for (var iX = 0; iX < Col*2; iX++) {
		for(var iY = 0; iY < Row; iY ++) {		
			obj_draw(iX,iY);
		}
	}
}


function obj_all_reload(){
	var Col = get_col();
	var Row = get_row();
	for (var iX = 0; iX < Col*2; iX++) {
		for(var iY = 0; iY < Row; iY ++) {		
			obj_reload(iX,iY);
		}
	}
}


function change_dot(){
	var time   = get_gotime();
	var Col    = get_col();
	var Row    = get_row();
	var width  = get_width();
	var height = get_height();

	for (var iX = 0; iX <= Col; iX++) {
		for (var iY = 0; iY <= Row; iY++) {
			var rX = Math.round(Math.random()*20-10);
			var rY = Math.round(Math.random()*20-10);
			dot[iX][iY]["x"] += rX;
			dot[iX][iY]["y"] += rY;

			var modul = Math.sqrt(
				Math.pow(dot[iX][iY]["x"]-get_center_x(),2)+Math.pow(dot[iX][iY]["y"]-get_center_y(),2)
			);
			modul = Math.floor(modul);

			if(modul > get_radius()) {
				cos = ( dot[iX][iY]["x"]-get_center_x() ) / modul;
				sin = ( dot[iX][iY]["y"]-get_center_x() ) / modul;
				dot[iX][iY]["x"] = get_center_x() + cos*get_radius();
				dot[iX][iY]["y"] = get_center_y() + sin*get_radius();
			}

			dot[iX][iY]['polygon']
			.animate(time, '=')
			.move( dot[iX][iY]["x"]-2 , dot[iX][iY]["y"]-1);
		}
	}
}

function dot_draw(){
	var Col = get_col();
	var Row = get_row();

	for (var iX = 0; iX <= Col; iX++) {
		for (var iY = 0; iY <= Row; iY++) {

			var d = Math.abs( iX - (Col/2) );
			var pr = d / (Col/2);



			var dy = Math.abs( iY - (Row/2) );
			var pry = dy / (Row/2);

			pr = 1 - (pr+pry)/2;

			pr *= 100;


			dot[iX][iY]['polygon'] = draw
			.circle(3)
			.move(dot[iX][iY]["x"],dot[iX][iY]["y"])
			.attr({ fill: getRandomBorderColor(0,pr) });
		}
	}	
}
















function gen_random_dot_x(){
	return Math.round(Math.random()*(getClientWidth()+100)-100);
}


function gen_random_dot_y(){
	return Math.round(Math.random()*(getClientHeight()+100)-100);
}

function gen_rs_dot(){
	return Math.round(Math.random()*(200+100)-100);
}

function mob(){
	for (var i = 0; i <= 15; i++) {
		var navX = gen_random_dot_x();
		var navY = gen_random_dot_y();
		var navX2 = navX+gen_rs_dot();
		var navY2 = navY+gen_rs_dot();
		var navX3 = navX+gen_rs_dot();
		var navY3 = navY+gen_rs_dot();

		var p1 = [ navX,navY ];
		var p2 = [ navX2,navY2 ];
		var p3 = [ navX3,navY3 ];
		var p = [p1, p2, p3];

		l[i].polygond1.animate(80000, '=').move(navX,navY)

		l[i].polygond2.animate(80000, '=').move(navX2,navY2);

		l[i].polygond3.animate(80000, '=').move(navX3,navY3);
		l[i].polygon.animate(80000, '=').plot(p);
	};
}


function gen_bac(){
	b = SVG(bac).size(getClientWidth()+50, getClientHeight()+50);

	
	for (var i = 0; i <= 15; i++) {
		l[i] = {};
		var navX = gen_random_dot_x();
		var navY = gen_random_dot_y();
		var navX2 = navX+gen_rs_dot();
		var navY2 = navY+gen_rs_dot();
		var navX3 = navX+gen_rs_dot();
		var navY3 = navY+gen_rs_dot();
		var p1 = [ navX,navY ];
		var p2 = [ navX2,navY2 ];
		var p3 = [ navX3,navY3 ];
		var p = [p1, p2, p3];
		l[i] = {
			polygon: 0,
			polygond1: 0,
			polygond2: 0,
			polygond3: 0,
		};

		l[i].polygond1 = b.circle(3)
		.move(navX,navY)
		.attr({ fill: "rgba(255,255,255,0.5)" });

		l[i].polygond2 = b.circle(3)
		.move(navX2,navY2)
		.attr({ fill: "rgba(255,255,255,0.5)" });

		l[i].polygond3 = b.circle(3)
		.move(navX3,navY3)
		.attr({ fill: "rgba(255,255,255,0.5)" });

		l[i].polygon = b.polyline(p)
		.fill('none')
		.stroke({ width: 1, "color": "rgba(255,255,255,0.1)" })
	}
mob();

setInterval(mob(),80000);
}

