import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CartServiceService } from './Services/cart-service.service';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

export interface Items {
  item: string,
  cards: card[],
}

export interface card {
  title: string,
  details: string,
  price: number,
}

export interface Cart {
  Title: string,
  Price: number,
  Number: number,
  Notes: string,
}

@Component({
  selector: 'app-main-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './main-page.component.html',
  styleUrl: './main-page.component.scss'
})
export class MainPageComponent implements OnInit {

  items: Items[] = [
    {
      item: 'الفروج',
      cards: [
        {
          title: 'نصف بروستد',
          details: 'بطاطا اكسترا، علبة مايونيز، علبة مخلل، كتشب',
          price: 74200
        },
        {
          title: 'فروج مسحب',
          details: 'بطاطا اكسترا، 2 علبة مايونيز، علبة مخلل، كتشب',
          price: 143600
        },
        {
          title: 'فروج مشوي',
          details: 'بطاطا اكسترا، 2 علبة مايونيز، علبة مخلل، كتشب',
          price: 143600
        }, {
          title: 'فروج مشوي عالفحم',
          details: 'بطاطا اكسترا، 2 علبة مايونيز، علبة مخلل، كتشب',
          price: 143600
        }
      ]
    },
    {
      item: 'شاورما',
      cards: [
        {
          title: 'سندويشة كبيرة',
          details: '150 غرام',
          price: 25000
        },
        {
          title: 'وجبة فرط',
          details: '200 غرام، مايونيز، مخلل',
          price: 50000
        },
        {
          title: 'وجبة عربي اكسترا',
          details: 'مايونيز، مخلل',
          price: 60000
        }, {
          title: 'نصف كيلو شاورما',
          details: 'بطاطا اكسترا، علبة مايونيز، علبة مخلل، كتشب',
          price: 190000
        }
      ]
    },
    {
      item: 'إضافات',
      cards: [
        {
          title: 'نصف بروستد',
          details: 'بطاطا اكسترا، علبة مايونيز، علبة مخلل، كتشب',
          price: 74200
        },
        {
          title: 'فروج مسحب',
          details: 'بطاطا اكسترا، علبة مايونيز، علبة مخلل، كتشب',
          price: 143600
        },
        {
          title: 'فروج مشوي',
          details: 'بطاطا اكسترا، علبة مايونيز، علبة مخلل، كتشب',
          price: 143600
        }, {
          title: 'فروج مشوي عالفحم',
          details: 'بطاطا اكسترا، علبة مايونيز، علبة مخلل، كتشب',
          price: 143600
        }
      ]
    },
    {
      item: 'مشروبات',
      cards: [
        {
          title: 'بيبسي عائلي',
          details: 'بطاطا اكسترا، علبة مايونيز، علبة مخلل، كتشب',
          price: 25000
        },
        {
          title: 'بيبسي تنك',
          details: 'بطاطا اكسترا، علبة مايونيز، علبة مخلل، كتشب',
          price: 15000
        },
        {
          title: 'سفن آب عائلي',
          details: 'بطاطا اكسترا، علبة مايونيز، علبة مخلل، كتشب',
          price: 25000
        },
      ]
    },
  ];
  cartArray: Cart[] = [];
  activeIndex = 0;
  totalPrice!: number;
  delivary = 10000;
  name = '';
  address = '';
  constructor(
    private cart: CartServiceService,
    private toastr: ToastrService
  ){}

  ngOnInit(): void {
    this.cart.totalPrice.subscribe((price: number) => {
      this.totalPrice = price;
    });

  }

  setActive(index: number) {
    this.activeIndex = index;
  }
  scroll(){
    const creditCardIcon = document.getElementById('credit-card-icon');
    const sendOrderSection = document.getElementById('send-order-section');
    creditCardIcon!.addEventListener('click', () => {
      sendOrderSection!.scrollIntoView({ behavior: 'smooth' });
    });
  }

  addItem(title: string, price: number){
    console.log(title, price);
    const newCartItem: Cart = {
      Title: title,
      Price: price,
      Number: 1,
      Notes: ''
    };
    const existingCartItem = this.cartArray.find(item => item.Title === title);
    if (existingCartItem){
      this.toastr.error('العنصر مضاف إلى السلة', 'خطأ');
    }
    else{
      this.toastr.success('تمت إضافة الصنف إلى السلة', '');
      this.cartArray.push(newCartItem);
      this.cart.addItemPrice(newCartItem.Price);
    }
  }
  increment(cart: Cart) {
    this.cart.incrementTotalPrice(cart.Price);
    cart.Number++;
  }

  decrement(cart: Cart) {
    if(cart.Number === 1){
      const index = this.cartArray.findIndex(item => item === cart);
        this.cartArray.splice(index, 1);
        this.cart.decrementTotalPrice(cart.Price);
    }
    else{
      this.cart.decrementTotalPrice(cart.Price);
      cart.Number--;
    }
  }
sendMessage() {
  const phoneNumber = '+963934711732';

  const message = `
🍗 *بروستد القصور* 🍗
━━━━━━━━━━━━━━━

📋 *طلب جديد*

👤 *الاسم:*
${this.name}

📍 *العنوان:*
${this.address}

🛒 *الطلبات:*
${this.cartArray.map(cart => `• ${cart.Title} × ${cart.Number}`).join('\n')}

🚚 *كلفة التوصيل:*
${this.delivary}

💰 *إجمالي الفاتورة:*
${this.totalPrice}

━━━━━━━━━━━━━━━
شكراً لاختياركم *بروستد القصور* ❤️
`;

  const whatsappUrl =
    `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(message)}`;

  window.open(whatsappUrl, '_blank');
  this.cartArray = [];
}
}
