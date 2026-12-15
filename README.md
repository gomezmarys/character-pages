# character-pages

## API

Base url: https://rickandmortyapi.com/api
https://rickandmortyapi.com/api/character?page=1

## How paging works

?page allows you to see different pages. If no page is specified the first page will be shown. -Source:https://rickandmortyapi.com/documentation

page variable shows the next page because it remembers which page I'm on and loads again going up by 1 which shows in the url

totalpages is what makes it disabled it once the last page is clicked. It took the total from data.info divided it by 20 and rounded it up. Next grays out on the last page and prev should gray out on page 1

## Live site

https://github.com/gomezmarys/character-pages
