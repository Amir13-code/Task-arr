// ##Task-01
// Adınız, cinsiniz və doğum tarixiniz olan user obyekti
// yaradın (name, gender, birthday).
// Konsola doğum tarixini çıxarın.

// let user = {
//     name: "Amir",
//     gender: "Male",
//     birthday: "10.10.2000",
//     age: 25,
//     setAge: function(newName){
//         this.name = newName},
//     getYearsBeforeRetirement: function(){
//       let qalanIller = 65 - this.age;
//       console.log(qalanIller);
//       return qalanIller;
//     }    
// };

// console.log(user.birthday);



// ##Task-02
// Bu obyektə yaş (age) əlavə edin və doğum tarixini silin.
// Alınmış obyekti konsola çıxarın.

// user.age = 25;
// delete user.birthday;
// console.log(user);



// ##Task-03
// Obyektə metodlar əlavə edin.
// setAge — istifadəçi yaşını dəyişdirən metoddur.
// getYearsBeforeRetirement — pensiyaya qədər istifadəçinin
// qalan illərinin sayını qaytaran metoddur.
// Bu metodları çağırın.

// user.setAge("Natiq");
// user.getYearsBeforeRetirement();




// ##Task-04
// Müştəri Kredit kartı ilə işləmək üçün obyekt yaradın.
// Müştərinin hesabı haqqında əsas məlumatları və onunla işləmə
// metodlarını əhatə edən client obyekti yaradın.
// #### =>client obyekti yaradın.

// ```
//     Kredit kartı müştərisi üçün aşağıdakı xüsusiyyətlərə malik obyekt yaradın:
//     - Tam adı müştərinin (fullName).
//     - Kredit limiti (creditLimit).
//     - Cari balans (balans).
//     - Minimum ödənişin faizi (precentOfMinPayment).
// ```

// #### =>Cari balans əldə etmək üçün getBalance metodu əlavə edin.

// ```
//     getBalance metodu, balans mənfi olarsa, müştərinin balansı və ya onun borcu haqqında bir mesaj qaytarır.
//     Metodun çağırılma nümunəsi:
//     console.log(client.getBalance()).
//     Mesaj nümunələri:
//     «Balansınız 3000»,
//     «Borcunuz 2000».

// ```

// #### =>Minimum ödəniş məbləği üçün getMinPaymant metodunu əlavə edin.

// ```
//     getMinPaymant metodu borc məbləği və minimum ödəniş
//     faizinə əsasən formalaşan minimum
//     ödəniş məbləği haqqında mesaj qaytarır.
//     Əgər borc yoxdursa, metod müvafiq mesajı qaytarır.
//     Metodun çağırılma nümunəsi:
//     console.log(client.getMinPaymant()).
//     Mesaj nümunələri:
//     «Minimum ödənişiniz 240»,
//     «Sizin borcunuz yoxdur».
// ```

// #### =>Hesabdan pul silmək üçün withdraw metodu əlavə edin.

// ```
//     withdraw metodu cari balansı parametr kimi ötürülən
//     pul məbləği qədər azaldır.
//     Mövcud vəsait kifayət deyilsə (cari balans və kredit
//     limitinin cəmi), metod konsola müvafiq mesajı çıxarır.
//     client.widthdraw(900)
// ```

// #### =>Hesaba pul əlavə etmək üçün refill metodu əlavə edin.

// ```
//     refill metodu parametr kimi qəbul edilən məbləğ qədər balansı artırır.
//     client.refill(1000)
// ```



// let client = {
//   fullName: "Amir Ehmedov",
//   creditLimit: 5000,
//   balans: -2000,
//   percentOfMinPayment: 5,
//   getBalance: function () {
//     if (this.balans >= 0) {
//       return `Balansiniz ${this.balans}`;
//     } else {
//       return `Borcunuz ${Math.abs(this.balans)}`;
//     }
//   },

//   getMinPaymant: function () {
//     if (this.balans < 0) {
//       let borc = Math.abs(this.balans);
//       let minOdenis = borc * this.percentOfMinPayment / 100;
//       return `Minimum ödenisiniz ${minOdenis}`;
//     } else {
//       return "Sizin borcunuz yoxdur";
//     }
//   },

//   withdraw: function (mebleg) {
//     let limit = this.balans + this.creditLimit;

//     if (mebleg <= limit) {
//       this.balans = this.balans - mebleg;
//       console.log(`Hesabdan ${mebleg} AZN cixildi. ${this.getBalance()}`);
//     } else {
//       console.log("Movcud vesait kifayet deyil.");
//     }
//   },

//   refill: function (mebleg) {
//     this.balans += mebleg;
//     console.log(`Hesab ${mebleg} AZN artirildi. ${this.getBalance()}`);
//   }


// };

// console.log(client.getBalance());
// console.log(client.getMinPaymant());
// console.log(client.getBalance());
// client.withdraw(900);
// client.refill(1000);




// ##Task-05
// Kalkulyator obyekti yaradın.
// Əsas riyazi hesablamaları yerinə yetirən və nəticəni
// yaddaşda saxlaya bilən kalkulyator obyekti yaradın.
//     - Obyekt yaradın və toplama, çıxma, vurma,
//     bölmə üçün metodlar əlavə edin.
//     Metodlar parametr kimi 2 ədəd götürür və bu ədədlər
//      üzərində müvafiq əməliyyatın nəticəsini qaytarır.
//     Yaddaşla işləmək imkanı əlavə edin.
//     - Obyektə dəyəri saxlamaq üçün özəllik əlavə edin.
//     Onunla işləmək üçün metodlar yaradın:
//     dəyərin yaddaşda saxlanması, yaddaşın təmizlənməsi,
//     yaddaşdan dəyərin oxunması.

// let calculator = {
//     toplama: function(a, b) {
//         return a + b;
//     },

//     cixma: function(a, b) {
//         return a - b;
//     },

//     vurma: function(a, b) {
//         return a * b;
//     },

//     bolme: function(a, b) {
//         if (b === 0) {
//             return "Sifira bolmek olmaz.";
//         }
//         return a / b;
//     }
// };


// console.log(calculator.toplama(5, 22)); 
// console.log(calculator.cixma(90, 43));  
// console.log(calculator.vurma(12, 7));   
// console.log(calculator.bolme(200, 5));  
// console.log(calculator.bolme(5, 0));  