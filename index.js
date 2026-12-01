const express = require("express");
const cors = require("cors");
const multer = require("multer");
const Joi = require("joi");
const app = express();
app.use(express.static("public"));
app.use(express.json());
app.use(cors());

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, "./public/images/");
    },
    filename: (req, file, cb) => {
      cb(null, file.originalname);
    },
  });
  
const upload = multer({ storage: storage });

let titles = [
    {
        "name": "Vivy -Flourite Eye's Song",
        "year": 2021,
        "count": "13 ep",
        "type": "Anime",
        "rating": 10,
        "status": "Completed",
        "cover": "images/vivy-thumb.png",
        "coverfull": "images/full/vivy-full.png",
        "genre": "Action, Adventure, Drama, Music, Time-Travel",
        "description": "When highly evolved AIs set out to eradicate mankind, the carnage that ensues fills the air with the stench of fresh blood and burning bodies. In a desperate bid to prevent the calamity from ever occurring, a scientist bets everything on a remnant from the past. Turning the clock back a hundred years, AIs are already an integral part of human society, programmed with specific missions meant to be carried out for their entire course of operation. Vivy, the first ever autonomous AI, is a songstress tasked with spreading happiness through her voice. In a theme park where she hardly ever gets a proper audience, she strives to pour her heart out into her performances, bound to repeat it day after day—that is, until an advanced AI from the future appears before her and enlists her help in stopping a devastating war a hundred years in the making. With no time to process the revelation that flips her world upside down, Vivy is catapulted into a century-long journey to avert the violent history yet to come. [Sourced from MyanimeList]",
        "trailer": "https://www.youtube.com/embed/rFSJEbRVHxQ?si=UB3Dl2A_mvJzkU1R",
        "_id": "vivy-flourite-eyes-song"
    },
    {
        "name": "Bleach: Thousand Year Blood War",
        "year": 2022,
        "count": "50 ep",
        "type": "Anime",
        "rating": 10,
        "status": "Watching",
        "cover": "images/bleachtybw-thumb.png",
        "coverfull": "images/full/bleach-tybw-full.png",
        "genre": "Action, Adventure, Drama, Shonen",
        "description": "Substitute Soul Reaper Ichigo Kurosaki spends his days fighting against Hollows, dangerous evil spirits that threaten Karakura Town. Ichigo carries out his quest with his closest allies: Orihime Inoue, his childhood friend with a talent for healing; Yasutora Sado, his high school classmate with superhuman strength; and Uryuu Ishida, Ichigo's Quincy rival. Ichigo's vigilante routine is disrupted by the sudden appearance of Asguiaro Ebern, a dangerous Arrancar who heralds the return of Yhwach, an ancient Quincy king. Yhwach seeks to reignite the historic blood feud between Soul Reaper and Quincy, and he sets his sights on erasing both the human world and the Soul Society for good. Yhwach launches a two-pronged invasion into both the Soul Society and Hueco Mundo, the home of Hollows and Arrancar. In retaliation, Ichigo and his friends must fight alongside old allies and enemies alike to end Yhwach's campaign of carnage before the world itself comes to an end. [Sourced from MyAnimeList]",
        "trailer": "https://www.youtube.com/embed/1sygUhb8Q2Y?si=CenjkYCuZqb3doBW",
        "_id": "bleach-tybw"
    },
    {
        "name": "Bleach",
        "year": 2004,
        "count": "366 ep",
        "type": "Anime",
        "rating": 10,
        "status": "Completed",
        "cover": "images/bleach-thumb.png",
        "coverfull": "images/full/bleach-full.png",
        "genre": "Action, Adventure, Drama, Shonen",
        "description": "Ichigo Kurosaki is an ordinary high schooler—until his family is attacked by a Hollow, a corrupt spirit that seeks to devour human souls. It is then that he meets a Soul Reaper named Rukia Kuchiki, who gets injured while protecting Ichigo's family from the assailant. To save his family, Ichigo accepts Rukia's offer of taking her powers and becomes a Soul Reaper as a result. However, as Rukia is unable to regain her powers, Ichigo is given the daunting task of hunting down the Hollows that plague their town. However, he is not alone in his fight, as he is later joined by his friends—classmates Orihime Inoue, Yasutora Sado, and Uryuu Ishida—who each have their own unique abilities. As Ichigo and his comrades get used to their new duties and support each other on and off the battlefield, the young Soul Reaper soon learns that the Hollows are not the only real threat to the human world. [Sourced from MyAnimeList]",
        "_id": "bleach"
    },
    {
        "name": "Fullmetal Alchemist: Brotherhood",
        "year": 2009,
        "count": "64 ep",
        "type": "Anime",
        "rating": 9.5,
        "status": "Completed",
        "cover": "images/fmabrotherhood-thumb.png",
        "coverfull": "images/full/fmabrotherhood-full.png",
        "genre": "Action, Adventure, Drama",
        "description": "Two brothers search for the Philosopher's Stone after a failed alchemy ritual costs them dearly. Their journey unravels a vast conspiracy reaching to the heart of the military state — a masterclass in plotting, character, and consequence.",
        "_id": "fullmetal-alchemist-brotherhood"
    },
    {
        "name": "Attack on Titan",
        "year": 2013,
        "count": "87 ep",
        "type": "Anime",
        "rating": 9.5,
        "status": "Completed",
        "cover": "images/aot-thumb.png",
        "coverfull": "images/full/aot-full.png",
        "genre": "Action, Adventure, Drama, Shonen",
        "description": "Centuries ago, mankind was slaughtered to near extinction by monstrous humanoid creatures called Titans, forcing humans to hide in fear behind enormous concentric walls. What makes these giants truly terrifying is that their taste for human flesh is not born out of hunger but what appears to be out of pleasure. To ensure their survival, the remnants of humanity began living within defensive barriers, resulting in one hundred years without a single titan encounter. However, that fragile calm is soon shattered when a colossal Titan manages to breach the supposedly impregnable outer wall, reigniting the fight for survival against the man-eating abominations. After witnessing a horrific personal loss at the hands of the invading creatures, Eren Yeager dedicates his life to their eradication by enlisting into the Survey Corps, an elite military unit that combats the merciless humanoids outside the protection of the walls. Eren, his adopted sister Mikasa Ackerman, and his childhood friend Armin Arlert join the brutal war against the Titans and race to discover a way of defeating them before the last walls are breached. [Sourced from MyAnimeList]",
        "trailer": "https://www.youtube.com/embed/MUCN-JwUvbY?si=Oke_MPkAibJ7K-_n",
        "_id": "attack-on-titian"
    },
    {
        "name": "Steins;Gate",
        "year": 2011,
        "count": "24 ep",
        "type": "Anime",
        "rating": 8.5,
        "status": "Completed",
        "cover": "images/steinsgate-thumb.png",
        "coverfull": "images/full/steinsgate-full.png",
        "genre": "Action, Adventure, Drama, Time-Travel",
        "description": "Eccentric scientist Rintarou Okabe has a never-ending thirst for scientific exploration. Together with his ditzy but well-meaning friend Mayuri Shiina and his roommate Itaru Hashida, Okabe founds the Future Gadget Laboratory in the hopes of creating technological innovations that baffle the human psyche. Despite claims of grandeur, the only notable \"gadget\" the trio have created is a microwave that has the mystifying power to turn bananas into green goo. However, when Okabe attends a conference on time travel, he experiences a series of strange events that lead him to believe that there is more to the \"Phone Microwave\" gadget than meets the eye. Apparently able to send text messages into the past using the microwave, Okabe dabbles further with the \"time machine,\" attracting the ire and attention of the mysterious organization SERN. Due to the novel discovery, Okabe and his friends find themselves in an ever-present danger. As he works to mitigate the damage his invention has caused to the timeline, Okabe fights a battle to not only save his loved ones but also to preserve his degrading sanity. [Sourced from MyAnimeList]",
        "trailer": "https://www.youtube.com/embed/m4en7ZkhX8c?si=NTH-Vjq-CkBzqlMy",
        "_id": "steins-gate"
    },
    {
        "name": "Vinland Saga",
        "year": 2019,
        "count": "48 ep",
        "type": "Anime",
        "rating": 8,
        "status": "Completed",
        "cover": "images/vinlandsaga-thumb.png",
        "coverfull": "images/full/vinlandsaga-full.png",
        "genre": "Action, Adventure, Drama, Shonen",
        "description": "Young Thorfinn grew up listening to the stories of old sailors that had traveled the ocean and reached the place of legend, Vinland. It's said to be warm and fertile, a place where there would be no need for fighting—not at all like the frozen village in Iceland where he was born, and certainly not like his current life as a mercenary. War is his home now. Though his father once told him, \"You have no enemies, nobody does. There is nobody who it's okay to hurt,\" as he grew, Thorfinn knew that nothing was further from the truth. The war between England and the Danes grows worse with each passing year. Death has become commonplace, and the viking mercenaries are loving every moment of it. Allying with either side will cause a massive swing in the balance of power, and the vikings are happy to make names for themselves and take any spoils they earn along the way. Among the chaos, Thorfinn must take his revenge and kill Askeladd, the man who murdered his father. The only paradise for the vikings, it seems, is the era of war and death that rages on. [Sourced from MyAnimeList]",
        "trailer": "https://www.youtube.com/embed/pahdCwHJjaU?si=4YpS9WBYEwmxWTl5",
        "_id": "vinland-saga"
    },
    {
        "name": "So I'm a Spider So what?",
        "year": 2015,
        "count": "16 vol",
        "type": "Light Novel",
        "rating": 10,
        "status": "Completed",
        "cover": "images/kumodesu-thumb.png",
        "coverfull": "images/full/kumodesu-full.png",
        "genre": "Action, Adventure, Drama, Fantasy, Magic",
        "description": "High School girl Hiiro Wakaba finds herself in a precarious situation when a flash of light engulfs her classroom. She soon wakes up to find herself in darkness, though it's really an egg. Upon breaking out of her egg she finds she's been reincarnated as a small spider and now must survive the horrors of the Great Elroe Labyrinth to which she can only fight tooth and nail to get stronger and evolve.",
        "_id": "so-im-a-spider-so-what"
    },
    {
        "name": "Didn't I Say to Make My Abilities Average in the Next Life?!",
        "year": 2016,
        "count": "20 vol",
        "type": "Light Novel",
        "rating": 8.7,
        "status": "Reading",
        "cover": "images/diatmmavnl-thumb.png",
        "coverfull": "images/full/distmmaaitnl-full.png",
        "genre": "Action, Adventure, Drama, Fantasy, Magic",
        "description": "When gifted student Kurihara Misato dies right after her high school graduation, she meets God and has a peculiar request: to make her abilities average in the next life. But few things--especially wishes--ever go quite as planned. As she navigates her new life as a ten-year-old girl in a magic-filled world, she realizes God has a unique definition of average! [Sourced from Amazon]",
        "_id": "distmmaaitnl"
    },
    {
        "name": "Arifureta: From Commonplace to World's Strongest",
        "year": 2015,
        "count": "13 vol",
        "type": "Light Novel",
        "rating": 8.5,
        "status": "Reading",
        "cover": "images/arifureta-thumb.png",
        "coverfull": "images/full/arifureta-full.png",
        "genre": "Action, Adventure, Drama, Shonen, Fantasy, Magic",
        "description": "Seventeen-year-old Hajime Nagumo is your average, everyday otaku. However, his simple life of pulling all-nighters and sleeping in school is suddenly turned upside down when he, along with the rest of his class, is summoned to a fantasy world! They’re treated like heroes and tasked with the duty of saving the human race from utter extinction. But what should have been any otaku’s paradise quickly turns into Hajime’s nightmare. While the rest of his class are blessed with godlike powers, Hajime’s job, Synergist, only has a single transmutation skill. Ridiculed and bullied by his classmates for being weak, he soon finds himself in despair. Will he be able to survive in this dangerous world of monsters and demons with only a glorified blacksmith’s level of strength? [Sourced from Amazon]",
        "_id": "arifureta-fctws"
    },
    {
        "name": "That Time I got Reincarnated as a Slime",
        "year": 2015,
        "count": "146 ch",
        "type": "Manga",
        "rating": 10,
        "status": "Reading",
        "cover": "images/tensura-tumb.png",
        "coverfull": "images/full/tensura-full.png",
        "genre": "Action, Adventure, Drama, Shonen, Fantasy, Magic",
        "description": "As players of Monster Hunter and Dungeons & Dragons know, the slime is not exactly the king of the fantasy monsters. So when a 37-year-old Tokyo salaryman dies and wakes up in a world of dragons and magic, he's a little disappointed to find he's become a blind, boneless slime monster. Mikami's middle age hasn't gone as he planned: He never found a girlfriend, he got stuck in a dead-end job, and he was abruptly stabbed to death in the street at 37. So when he wakes up in a new world straight out of a fantasy RPG, he's disappointed but not exactly surprised to find that he's not a knight or a wizard but a blind slime demon. But there are chances for even a slime to become a hero... [Sourced from Amazon]",
        "_id": "tensura"
    },
    {
        "name": "Berserk",
        "year": 1989,
        "count": "364 ch",
        "type": "Manga",
        "rating": 9.7,
        "status": "Reading",
        "cover": "images/berserk-thumb.png",
        "coverfull": "images/full/berserk-full.png",
        "genre": "Action, Adventure, Drama, Seinen, Fantasy",
        "description": "Created by Kentaro Miura, Berserk is manga mayhem to the extreme - violent, horrifying, and mercilessly funny - and the wellspring for the internationally popular anime series. Not for the squeamish or the easily offended, Berserk asks for no quarter - and offers none! His name is Guts, the Black Swordsman, a feared warrior spoken of only in whispers. Bearer of a gigantic sword, an iron hand, and the scars of countless battles and tortures, his flesh is also indelibly marked with The Brand, an unholy symbol that draws the forces of darkness to him and dooms him as their sacrifice. But Guts won't take his fate lying down; he'll cut a crimson swath of carnage through the ranks of the damned - and anyone else foolish enough to oppose him! Accompanied by Puck the Elf, more an annoyance than a companion, Guts relentlessly follows a dark, bloodstained path that leads only to death...or vengeance. [Sourced from Amazon]",
        "_id": "berserk"
    }
]

app.get("/api/titles", (req,res)=>{
    res.send(titles);
});

app.get("/api/titles/:id", (req,res)=>{
  const foundTitle=titles.find((title)=>title._id===req.params.id);
  res.send(foundTitle);
});

app.post("/api/titles", upload.fields([{name: "cover"},{name: "coverfull"}]), (req,res)=>{
    console.log("In POST")

    let id = ((req.body.name).toLowerCase())

    id = id.replaceAll(" ","-")
    id = id.replaceAll(":","")
    id = id.replaceAll(";","")
    id = id.replaceAll(",","")
    id = id.replaceAll("'","")

    if (titles.some(title => title._id === id)) {
        id = `${id}-1`
    }

    const cover = req.files?.cover ? `images/${req.files.cover[0].filename}` : "";
    const coverfull = req.files?.coverfull ? `images/${req.files.coverfull[0].filename}` : "";

    const title = {
    name:req.body.name,
    year:Number(req.body.year),
    count:req.body.count,
    type:req.body.type,
    rating:Number(req.body.rating),
    status:req.body.status,
    cover,
    coverfull,
    genre:req.body.genre,
    description:req.body.description,
    trailer:req.body.trailer,
    _id:id,
}
    const result = validatetitle(title);

    if(result.error) {
        console.log("Error in validation")
        res.status(400).send(result.error.details[0].message);
        return
    }

    console.log("Validation Passed") 

    titles.push(title)

    res.status(200).send(title);
})


app.put("/api/titles/:id", upload.fields([{name: "cover"},{name: "coverfull"}]), (req,res)=>{
    console.log("In put")

    const foundTitle = titles.find((title)=>title._id===req.params.id);

    if(foundTitle){
        console.log(foundTitle)
    }

    if (!foundTitle){
        res.status(404).send("The title you want to modify is not avaliable")
    }

    const cover = req.files?.cover ? `images/${req.files.cover[0].filename}` : foundTitle.cover;
    const coverfull = req.files?.coverfull ? `images/${req.files.coverfull[0].filename}` : foundTitle.coverfull;


    foundTitle.name = req.body.name
    foundTitle.year = Number(req.body.year)
    foundTitle.count = req.body.count
    foundTitle.type = req.body.type
    foundTitle.rating = Number(req.body.rating)
    foundTitle.status = req.body.status
    foundTitle.cover = cover
    foundTitle.coverfull = coverfull
    foundTitle.genre = req.body.genre,
    foundTitle.description = req.body.description
    foundTitle.trailer = req.body.trailer

    const result = validatetitle(foundTitle);

    if(result.error) {
        console.log("Error in validation")
        res.status(400).send(result.error.details[0].message);
        return
    }

    console.log("Validation Passed") 


    res.status(200).send(foundTitle);
    console.log(foundTitle)
})


app.delete("/api/titles/:id", (req,res)=>{

    const foundTitle = titles.find((title)=>title._id===req.params.id);

    if (!foundTitle){
        res.status(404).send("The title you want to modify is not avaliable")
    }

    const index = titles.indexOf(foundTitle)
    titles.splice(index,1)
    res.status(200).send(foundTitle)

})



const validatetitle = (title) => {
    const schema = Joi.object({
        name:Joi.string().min(3).required(),
        year:Joi.number().min(1900).required(),
        count:Joi.string().required(),
        type:Joi.string().required(),
        rating:Joi.number().min(0).required(),
        status:Joi.string().required(),
        cover:Joi.required(),
        coverfull:Joi.required(),
        genre:Joi.string().min(5).required(),
        description:Joi.string().min(100).required(),
        trailer:Joi.string().allow(""),
        _id:Joi.string().allow(""),
    })
    return schema.validate(title)
}

//listen for incoming requests
app.listen(3001, ()=>{
  console.log("Server is up and running");
});