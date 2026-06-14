

function calculateTotal(){

    alert("in calculate total function");
        //Prioces
        const priceXl = 30;
        const priceL = 20;
        const priceM = 10;
        const priceS = 5;

        //getting quantities from input box
       var xl=document.getElementById("xl").value || 0;
       var l=document.getElementById("l").value || 0;
       var m=document.getElementById("m").value || 0;   
       var s=document.getElementById("s").value || 0; 
      

    //calculate total price
      const total = (xl*priceXl) + (l*priceL) + (m*priceM) + (s*priceS);

      document.getElementById("final").innerHTML = "Your Total is $"+total;

      document.getElementById("order").innerHTML = "Order Placed";

      document.getElementById("xl").value = "";
       document.getElementById("l").value = "";
       document.getElementById("m").value = "";   
       document.getElementById("s").value = ""; 

      }
