function obj_d1_x(x,y){
	var dot1 = obj[x][y]["dot1"];
	var pos_x = dot1["x"];
	var pos_y = dot1["y"];
	return dot[pos_x][pos_y]["x"];
}
function obj_d1_y(x,y){
	var dot1 = obj[x][y]["dot1"];
	var pos_x = dot1["x"];
	var pos_y = dot1["y"];
	return dot[pos_x][pos_y]["y"];
}
function obj_d2_x(x,y){
	var dot1 = obj[x][y]["dot2"];
	var pos_x = dot1["x"];
	var pos_y = dot1["y"];
	return dot[pos_x][pos_y]["x"];
}
function obj_d2_y(x,y){
	var dot1 = obj[x][y]["dot2"];
	var pos_x = dot1["x"];
	var pos_y = dot1["y"];
	return dot[pos_x][pos_y]["y"];
}
function obj_d3_x(x,y){
	var dot1 = obj[x][y]["dot3"];
	var pos_x = dot1["x"];
	var pos_y = dot1["y"];
	return dot[pos_x][pos_y]["x"];
}
function obj_d3_y(x,y){
	var dot1 = obj[x][y]["dot3"];
	var pos_x = dot1["x"];
	var pos_y = dot1["y"];
	return dot[pos_x][pos_y]["y"];
}

function get_obj_plot(x,y){
	var p1 = [ obj_d1_x(x,y) , obj_d1_y(x,y) ];
	var p2 = [ obj_d2_x(x,y) , obj_d2_y(x,y) ];
	var p3 = [ obj_d3_x(x,y) , obj_d3_y(x,y) ];
	var p = [p1, p2, p3];
	return p;
}