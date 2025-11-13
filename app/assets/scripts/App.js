import '../styles/styles.css';
/*import MobileMenu from './modules/MobileMenu';*/
import AOS from 'aos';

AOS.init({
    duration: 1500
});

/*new MobileMenu();*/

if(module.hot) {
    module.hot.accept()
}