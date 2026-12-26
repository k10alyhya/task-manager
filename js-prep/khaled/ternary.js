function likeText(isLiked){
    return isLiked ? "جازلك" : "ماعجبك"
}
console.log(likeText(true));
console.log(likeText(false));

function statustText(count){
   return count ? `فيه اعجابات ${count}` : `مافيه اعجابات ${count}` 
}
console.log(statustText(0));
console.log(statustText(5));
