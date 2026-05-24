       function OpenNav(){
            var nav = document.querySelector('.nav-horizontal-text');
            nav.classList.toggle('open');
       }
       function OpenFullScreen(src){
            document.querySelector('#full-screen video').src = src;
            document.getElementById('full-screen').classList.add('open')
       }
       function CloseFullScreen() {
        document.getElementById('full-screen').classList.remove('open');
        document.querySelector('#full-screen video').src = '';
        }