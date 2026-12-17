<h1 align="center">Hi there, I'm <a href="https://github.com/eeugene152/" target="_blank">Eugene Emelkhovsky</a> 
<img src="https://github.com/blackcater/blackcater/raw/main/images/Hi.gif" height="32"/></h1>
<h3 align="center">Front learner from Russia 🇷🇺</h3>


#### мини проект предназначен для тренировки

- вообще создания минипроектов в целом `)))`
- тренировка азов redux-toolkit

дальше посмотрим
первая часть - тоже самое но с редьюсерами тут -
### [на GitHub](https://github.com/eeugene152/reducer-books-add-delete)
вторая часть - тоже самое но с обычным redux тут -
### [на GitHub](https://github.com/eeugene152/redux-books-add-delete)


#### шаги изменения

- пакеты @reduxjs/toolkit и react-redux уже установлены (т.к. перерабатываю предыдущую версию на redux). если нет - установить
- создаем слайс (в services/slices). createSlice - объединяет начальное состояние, редьюсеры и генераторы экшенов в одном месте.
- туда же перекидываем изначальный список. только делаем его не списком а частью объекта. и используем при создании слайса.
- не забываем экспортировать экшены и редьюсеры
- в хранилище соответственно подтягиваем редьюсеры из созданного слайса
- в инпуте переделываем dispatch - убираем старые экшены, импортируем и добавляем новые. там используем созданный объект.
- в айтемах также убираем старый экшен delete_book и импортируем и прописываем новый в dispatch, используя id.
- в booklist - обратить внимание, что map надо применять не к объекту (мы меняли список на объект со списком внутри), а к части объекта - где лежит список книг.


# Авторство:

- GitHub: [@eeugene152](https://github.com/eeugene152/)
- Telegram: [@eemelkhovsky](https://t.me/eemelkhovsky/)

---

_Проект выполнен в учебных целях._
