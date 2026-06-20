
$("#animate").css("opacity",0);

set_col(18);
set_row(12);
set_gotime(10);
set_width(getClientHeight()-20);
set_height(getClientHeight()-20);


$("#animate").css("width",getClientHeight()-20);
var h = Math.floor(getClientHeight()/2)-30;

$("#text h1").css("margin-top", h );



geterate_dots();
generate_objects();
create_field('animate');


setTimeout(function () {
	obj_all_draw();
	dot_draw();
	for (var i = 1; i <= 10; i++) {
		change_dot();
		obj_all_reload();
	};

	set_gotime(9000);
	setInterval(function() {
		change_dot();
		obj_all_reload(); 
	},get_gotime());



	setTimeout(function () {
		$("#animate").css("opacity",1);
	},1000);


/*

var css_hover = {
		"fill-opacity":"0.9",
		"stroke-opacity":"1",
	};

var css_normal = {
		"fill-opacity":"0",
		"stroke-opacity":"0.5"
	};

	
$("polygon").mouseenter(function(){
	var r = $(this);
	r.css(css_hover);
	r.next().css(css_hover);
	r.next().next().css(css_hover);
	r.prev().css(css_hover);
	
});


$("polygon").mouseleave(function(){
	var r = $(this);
	

	setTimeout(function() {
		r.css(css_normal);
		r.next().css(css_normal);
		r.next().next().css(css_normal);
		r.prev().css(css_normal);
	}, 500);
});*/



},1000);







//gen_bac();


//$("").animate({rotate: '360deg'}, 40000);

