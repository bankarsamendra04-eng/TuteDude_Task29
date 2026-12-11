import nikeAirMax90Img from '../assets/shoes/nike-air-max-90.jpg';
import nikeDunkLowImg from '../assets/shoes/nike-dunk-low.jpg';
import adidasUltraboostImg from '../assets/shoes/adidas-ultraboost-22.jpg';
import pumaRsXImg from '../assets/shoes/puma-rs-x.jpg';
import newBalance574Img from '../assets/shoes/new-balance-574.jpg';
import uspaPanalImg from '../assets/shoes/uspa-panal-sneaker.jpg';
import converseChuck70Img from '../assets/shoes/converse-chuck-70.jpg';
import asicsGelKayanoImg from '../assets/shoes/asics-gel-kayano-14.jpg';
import underArmourHovrImg from '../assets/shoes/under-armour-hovr-phantom.jpg';
import mactreeAnkleBootsImg from '../assets/shoes/mactree-ankle-boots.jpg';

/**
 * Multi-brand shoe catalog (10 shoes across 9 brands).
 * Includes the 6 reference models from the assignment video plus
 * additional branded sneakers.
 */
export const shoes = [
  {
    id: 1,
    brand: 'UrbanStep',
    name: 'White Casual Sneaker',
    price: 70,
    image: nikeDunkLowImg,
  },
  {
    id: 2,
    brand: 'MACTREE',
    name: "MACTREE Men's Mid Top Ankle Boots",
    price: 90,
    image: mactreeAnkleBootsImg,
  },
  {
    id: 3,
    brand: 'Campus',
    name: "Campus Men's OG-03 Sneakers",
    price: 75,
    image: converseChuck70Img,
  },
  {
    id: 4,
    brand: 'Campus',
    name: "Campus Men's Sneakers",
    price: 50,
    image: underArmourHovrImg,
  },
  {
    id: 5,
    brand: 'U.S. POLO ASSN.',
    name: "U.S. POLO ASSN. Men's PanalSneaker",
    price: 99,
    image: uspaPanalImg,
  },
  {
    id: 6,
    brand: 'ASIAN',
    name: "ASIAN Men's Sports Shoes",
    price: 68,
    image: nikeAirMax90Img,
  },
  {
    id: 7,
    brand: 'Adidas',
    name: 'Ultraboost 22',
    price: 160,
    image: adidasUltraboostImg,
  },
  {
    id: 8,
    brand: 'Puma',
    name: 'RS-X Efekt',
    price: 110,
    image: pumaRsXImg,
  },
  {
    id: 9,
    brand: 'New Balance',
    name: '574 Core',
    price: 95,
    image: newBalance574Img,
  },
  {
    id: 10,
    brand: 'ASICS',
    name: 'Gel-Kayano 14',
    price: 150,
    image: asicsGelKayanoImg,
  },
];
