        const moodData = {
            rad:{emoji:'🤩',label:'Rad'},
            good:{emoji:'😊',label:'Good'},
            meh:{emoji:'😐',label:'Meh'},
            bad:{emoji:'😞',label:'Bad'},
            awful:{emoji:'😩',label:'Awful'},
        }
        // let selectedMood = null;
        // let selectedEmoji = null;
        let obj = null;

        document.querySelectorAll(".emoj-btn").forEach((btn)=>{
            btn.classList.remove('selected');
            btn.addEventListener("click",selectMood);
        });

        function selectMood(){
            document.querySelectorAll(".emoj-btn").forEach((btn)=>{
                            btn.classList.remove('selected');
            })
            this.classList.add('selected');
            let key = this.classList[1];
            // selectedMood = moodData[key].label;
            // selectedEmoji = moodData[key].emoji;
            // console.log(selectedMood,selectedEmoji)
            let id = Date.now();
            obj = {id:id,emoji:moodData[key].emoji,label:moodData[key].label}
             document.querySelector('.log-btn').disabled = false; // ✅
            // console.log(obj);
        }

        document.querySelector(".log-btn").addEventListener("click",selectLog);

        function selectLog(){
            if(!obj){
                alert("please select mood first");
                return;
            }
            let note=document.querySelector("#note").value;
            let date = new Date().toLocaleString('en-US',{
                weekday:'short',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'
            });
            
            obj.date=date;
            obj.note=note;
            console.log(obj);
            saveToLocalStorage(obj);
            obj=null;
            document.querySelector("#note").value="";
            document.querySelectorAll(".emoj-btn").forEach((btn)=>{
                btn.classList.remove('selected');
            })
             document.querySelector('.log-btn').disabled = true; // ✅
             showEntries();
        }

        function saveToLocalStorage(obj){
            let entries = JSON.parse(localStorage.getItem('entryData'))||[];
            entries.unshift(obj);
            localStorage.setItem('entryData',JSON.stringify(entries));
        }

        function showEntries(){
            document.querySelector(".ending").style.display="none";
            
            let entries = JSON.parse(localStorage.getItem('entryData'));
            if(entries===null){
                document.querySelector(".ending").style.display="initial";
                document.querySelector(".entryDisplay").innerHTML = ""; // clear stale list too
                return;
            }
                let display = document.querySelector(".entryDisplay");
                display.innerHTML="";
                let entryHeading = document.createElement("h2");
                entryHeading.classList.add("entry-heading");
                entryHeading.textContent="Past entries";
                display.appendChild(entryHeading);
                entries.forEach((object)=>{
                // create required elements
                let card = document.createElement("div");
                card.classList.add("card");
                let ed = document.createElement("span");
                ed.classList.add("emoji-display");
                ed.textContent=object.emoji;
                card.appendChild(ed);
                let mn = document.createElement("span");
                mn.classList.add("mood-name");
                mn.textContent=object.label;
                card.appendChild(mn);
                let date = document.createElement("span");
                date.classList.add("date");
                date.textContent=object.date;
                card.appendChild(date);
                let btnbox = document.createElement("span");
                let del = document.createElement("button")
                del.classList.add("del");
                del.textContent="X";
                del.addEventListener("click",()=>{
                    deleteEntry(object.id);
                })
                btnbox.appendChild(del)
                card.appendChild(btnbox);
                let notebox = document.createElement("div");
                notebox.classList.add("note-display");
                notebox.textContent=object.note;
                card.appendChild(notebox);
                display.appendChild(card);             
});
            }
        

        //delete function
        function deleteEntry(id){
        let entries = JSON.parse(localStorage.getItem('entryData'));
        let newEntries = entries.filter((entry)=>entry.id!==id);
        if(newEntries.length!==0){
        localStorage.setItem("entryData", JSON.stringify(newEntries));
        }else {
                localStorage.removeItem("entryData"); // ✅ properly clears storage when last entry deleted
            }
        showEntries();
        }

    showEntries();

    

