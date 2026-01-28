import { renderCheckoutHeader } from './checkout/checkoutHeader.js';
import {renderOrderSummary} from './checkout/orderSummary.js';
import { renderPaymentSummary } from './checkout/paymentSummary.js';
import { loadProductsFetch } from '../data/products.js';
import {loadCart, loadCartFetch} from '../data/cart.js';
import '../data/car.js';
//import '../data/cart-class.js';
// import '../data/backend-practice.js';

// async is a shortcut for promise
async function loadPage(){
    try{
        // throw 'error1';
        await Promise.all([
            loadProductsFetch(),
            loadCartFetch()
        ]);
//   const value = await new Promise((resolve, reject) => {
//     // throw 'error2';
//         loadCart(() => {
//             // reject('error3');
//             resolve();
//         });
    // });
    } catch(error){
        console.log('Unexpexted error. Please try again later.');
    }
   
    renderCheckoutHeader();
    renderOrderSummary();
    renderPaymentSummary();
}
loadPage();

// promiseall let us run multiple promises at the same time and wait for all of them to finish
// Promise.all([
//    loadProductsFetch(),
//     new Promise((resolve) => {
//         loadCart(() => {
//             resolve();
//         });
//     })

// ]).then((values) => {
//     console.log(values);
//     renderOrderSummary();
//     renderPaymentSummary();
// });

// Promise is ain build function that work like call back - wait for some code to finsih
// new Promise((resolve) => {
//     loadProducts(() => {
//         resolve('value1');
//     });
// }).then((value) => {
//     console.log(value);
//     return new Promise((resolve) => {
//         loadCart(() => {
//             resolve();
//         });
//     });
// }).then(() => {
//     renderOrderSummary();
//     renderPaymentSummary();
// });

// loadProducts(() => {
//     loadCart(() => {
//     renderOrderSummary();
//     renderPaymentSummary();
//     });
// });

