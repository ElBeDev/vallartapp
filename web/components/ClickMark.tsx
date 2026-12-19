// Marca los clics de personas en los botones de salida (/ir/ y /reservar) con h=1, justo al hacer clic.
// Los bots leen los enlaces del HTML y los piden sin ejecutar esto, con navegadores disfrazados y una IP
// distinta cada vez: sin la marca, la redirección funciona igual pero el clic no se cuenta (lib/clics.ts).
// Va como script en línea para que sirva aunque la página todavía no termine de cargar. La marca se quita
// enseguida para que no se vaya en un enlace copiado.
const SCRIPT = `(function(){
function out(u){return u.origin===location.origin&&(u.pathname.indexOf('/ir/')===0||u.pathname==='/reservar')}
function click(e){
if(!e.isTrusted||e.button===2||!e.target.closest)return;
var a=e.target.closest('a[href]');if(!a)return;
var old=a.getAttribute('href'),u=new URL(a.href);if(!out(u))return;
u.searchParams.set('h','1');a.setAttribute('href',u.pathname+u.search);
setTimeout(function(){a.setAttribute('href',old)},0)}
document.addEventListener('click',click,true);
document.addEventListener('auxclick',click,true);
document.addEventListener('submit',function(e){
var f=e.target;if(!e.isTrusted||!out(new URL(f.action)))return;
var i=document.createElement('input');i.type='hidden';i.name='h';i.value='1';f.appendChild(i);
setTimeout(function(){i.remove()},0)},true)})()`;

export function ClickMark() {
  return <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />;
}
