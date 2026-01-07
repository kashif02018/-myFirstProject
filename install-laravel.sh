#/bin/bash
clear
echo -e "\033[0;32m "
echo -e "░█    █▀▀█ █▀▀█ █▀▀█ ▀█ █▀ █▀▀ █     ░█▄ ░█ █▀▀█   ░█▀▀█ █▀▀█ █▀▄▀█ █▀▀█ █▀▀█ █▀▀ █▀▀ █▀▀█ "
echo -e "░█    █▄▄█ █▄▄▀ █▄▄█  █▄█  █▀▀ █     ░█░█░█ █  █   ░█    █  █ █ ▀ █ █  █ █  █ ▀▀█ █▀▀ █▄▄▀ "
echo -e "░█▄▄█ ▀  ▀ ▀ ▀▀ ▀  ▀   ▀   ▀▀▀ ▀▀▀   ░█  ▀█ ▀▀▀▀   ░█▄▄█ ▀▀▀▀ ▀   ▀ █▀▀▀ ▀▀▀▀ ▀▀▀ ▀▀▀ ▀ ▀▀ "
echo -e "                  **Installing Laravel Project without using Composer**"
echo -e "\033[0m"
echo -e "\033[0;32mEnter your Laravel project name (eg: my-project)\033[0m"
folder1="laravel-zoom-app"
if [ -z "$folder1" ]
then
    echo -e "\033[0;31mProject name cannot be empty. Exiting...\033[0m"
    echo -e ""
    exit 0
fi
if [ -d "$folder1" ]
then
    echo -e "\033[0;31mDirectory '$folder1' already exists. Exiting...\033[0m"
    echo -e ""
    exit 0
fi
selected_choice="Laravel 9.x"
mkdir "$folder1"
echo -e "\033[0;32mDownloading Laravel No Composer... \033[0m";

if [ "$selected_choice" = "Laravel 8.x" ];
then
    curl -o laravel.tar.gz "https://raw.githubusercontent.com/alifdarsim/laravel-no-composer/master/laravel8.tar.gz"
elif [ "$selected_choice" = "Laravel 9.x" ];
then
    curl -o laravel.tar.gz "https://raw.githubusercontent.com/alifdarsim/laravel-no-composer/master/laravel9.tar.gz"
else
    echo "Comming soon"
    exit 0
fi

tar -xf laravel.tar.gz -C ./"$folder1"
rm laravel.tar.gz
(cd "$folder1" && php artisan key:generate)
echo -e "\U0002713 \033[1;32mYour ${selected_choice:0:-2} project setup is complete \033[0m ";
echo ""
echo -e "To run your laravel project (local)";
echo -e " 1. cd $folder1";
echo -e " 2. php artisan serve";
echo ""