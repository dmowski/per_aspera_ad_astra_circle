function getClientHeight(){return document.compatMode=='CSS1Compat' && !window.opera?document.documentElement.clientHeight:document.body.clientHeight;}
function getClientWidth(){  return document.compatMode=='CSS1Compat' && !window.opera?document.documentElement.clientWidth:document.body.clientWidth;}


var dot = {};  // Масив точек
var obj = {};  // Масив объектов
var Col;       // Количество столбцов
var Row;       // Количество рядов
var Width;     // Ширина
var Height;    // Высота
var draw;
var go_time;
var radius;




var b;
var l = {};