console.log("Scriptet funkar, Ali!");

// ===== UPPGIFT 2 =====
{
  var a = "jag är var";
  let b = "jag är let";
  const c = "jag är const";

  console.log("Inne i blocket:", a, b, c);
}
console.log("Utanför blocket (var):", a);

/* 
Reflektion uppgift 2:
1) var fungerar utanför blocket, men let och const är blockscope och går inte att använda utanför { }.
2) console.log inuti blocket fungerar för alla variabler, men utanför blocket fungerar bara var eftersom let och const inte existerar där.
*/

// ===== UPPGIFT 3 =====
console.log("'3' == 3:", "3" == 3);
console.log("'3' === 3:", "3" === 3);

console.log("null == undefined:", null == undefined);
console.log("null === undefined:", null === undefined);

console.log("NaN === NaN:", NaN === NaN);

let testValue = undefined;
let result = testValue ? "truthy" : "falsy";

console.log("undefined är:", result);

/* 
Reflektion uppgift 3:
1) == jämför efter typ-konvertering, === kräver samma typ och värde.
2) undefined blir falsy i en ternary eftersom den räknas som "falskt" värde.
3) null = inget värde, undefined = inget tilldelat värde, NaN = ogiltigt tal.
*/

// ===== UPPGIFT 4 =====
function greet(name) {
  return "Hej " + name;
}
console.log(greet("Ali"));
let name = "GlobalName";
console.log("Global name:", name);
console.log("Funktionens namn (parameter):", greet("Bilal"));

/* 
Reflektion uppgift 4:
1) Vanliga funktioner kan anropas innan de skrivs (hoisting).
2) Arrowfunktioner och funktionsuttryck måste skrivas innan de används.
3) Den globala variabeln name påverkar inte funktionen; parametern är lokal.
4) Parameter = namn i funktionen, argument = värdet, variabel = lagrar värden.
*/
