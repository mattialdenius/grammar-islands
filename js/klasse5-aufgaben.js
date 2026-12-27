// Zusatzaufgaben Klasse 5: eine Zeile je Aufgabe, drei Blöcke je Thema (leicht, mittel, schwer; getrennt durch ---)
//   Satz = richtig/falsch/falsch   auswählen (#go = Grundform für die Rückmeldung)
//   Satz > überzähliges Wort       Satz ordnen (> - ohne überzähliges Wort)
//   Satz ! Lösung/Lösung           selbst schreiben
//   @ richtiger Satz / falscher    ganze Sätze auswählen
// Satz: siehe klasse5.js (§ = Lücke). Ohne Satzzeichen wird ein Punkt ergänzt. %kürzel = Tipp oder Hinweis von unten.
{
const TIP={the:['Du weißt schon, was gemeint ist.','You know which one it is.'],past:['Schau auf die Zeitangabe: Es ist vorbei.','Look at the time words: it is finished.'],more:['Das sind mehrere, also *they*.','That is more than one, so they.']};
const CUE={do:['*do* oder *does*?','do or does?'],did:['*do* oder *did*?','do or did?'],wess:['Wessen?','Whose?'],wer:['Wer?','Who?'],no:['Es ist nicht nötig.','It is not necessary.'],mu:['Es ist nötig.','It is necessary.'],ca:['Es ist möglich.','It is possible.'],cn:['Es ist nicht möglich.','It is not possible.']};
const N={
g1:`s:This v:is o:§ &:book = Tom’s/Tom
s:§ &:cat v:is x:white = Emma’s/Emmas
s:This v:is o:my &:§ &:hat = dad’s/dads
s:My &:§ &:bike v:is x:new = sister’s/sister
s:§ &:room v:is x:nice = Ben’s/Bens
s:I v:like o:§ &:T-shirt = Anna’s/Annas
s:This v:is o:my &:§ &:garden = aunt’s/aunts
---
s:This v:is o:Emma’s &:house > Emma
s:My &:dad’s &:hat v:is x:black > dads
s:Ben’s &:guinea_pig v:is x:funny > Ben
s:I v:like o:my &:cousin’s &:dog > cousin
q:Where v:is s:Tom’s &:book e:? > Tom
s:My &:grandmother’s &:cat v:is x:old > grandmothers
s:This v:is o:my &:brother’s &:computer > brother
---
s:This v:is o:§ &:room e:. || (Emma) ! Emma’s
s:§ &:cat v:is x:white e:. || (Ben) ! Ben’s
s:My &:§ &:bike v:is x:red e:. || (brother) ! brother’s
s:I v:like o:my &:§ &:photo e:. || (grandfather) ! grandfather’s
s:This v:is o:my &:§ &:mobile e:. || (mum) ! mum’s
s:My &:§ &:trainers v:are x:blue e:. || (cousin) ! cousin’s
q:Where v:is s:§ &:cap e:? || (Tom) ! Tom’s`,
g2:`s:You v:§ x:funny = are/is
s:She v:§ o:my_sister = is/are
s:We v:§ p:in_the_house = are/is
s:It v:§ x:green = is/are
s:I v:§ p:in_my_room = am/are
s:Tom_and_Ben v:§ o:friends = are/is
s:My_dog v:§ x:brown = is/are
---
s:I v:am x:ready > is
s:My_parents v:are p:in_the_garden > is
s:The_book v:is x:interesting > are
s:They v:are p:from_England > is
s:Emma_and_I v:are o:cousins > am
s:Your_room v:is x:cool > are
s:My_shoes v:are p:under_the_bed > is
---
s:Ben v:§ p:in_the_kitchen e:. || (be) ! is
s:My_trainers v:§ x:new e:. || (be) ! are
s:You v:§ o:my_friend e:. || (be) ! are
s:I v:§ x:eleven e:. || (be) ! am
s:The_lamp v:§ x:yellow e:. || (be) ! is
s:Emma_and_Tom v:§ p:at_home e:. || (be) ! are
s:We v:§ x:busy e:. || (be) ! are`,
g3:`s:I v:have o:three &:§ = books/book
s:This v:is o:one &:§ = chair/chairs
s:Ben v:has o:five &:§ = caps/cap
s:There v:are o:two &:§ p:in_the_house = bathrooms/bathroom
s:We v:have o:one &:§ = dog/dogs
s:There v:are o:four &:§ p:in_the_garden = trees/tree
s:Emma v:has o:six &:§ = T-shirts/T-shirt
---
s:My_sister v:has o:three &:§ = dresses/dress/dresss #dress
s:There v:are o:two &:§ p:in_my_room = shelves/shelfs/shelf #shelf
s:Three &:§ v:are p:in_the_park = families/familys/family #family
s:There v:are o:five &:§ p:under_the_bed = boxes/boxs/box #box
s:I v:have o:four &:§ = cousins/cousines/cousin #cousin
s:There v:are o:two &:§ p:in_the_kitchen = windows/windowes/window #window
s:Tom v:has o:two &:§ = photos/photoes/photo #photo
---
s:There v:are o:two &:§ p:in_the_bedroom e:. || (lamp) ! lamps
s:I v:have o:three &:§ e:. || (dress) ! dresses
s:My_aunt v:has o:two &:§ e:. || (cat) ! cats
s:There v:are o:three &:§ p:in_the_park e:. || (dog) ! dogs
s:My_mum v:has o:four &:§ e:. || (shelf) ! shelves
s:There v:are o:two &:§ p:in_the_garden e:. || (family) ! families
s:We v:have o:five &:§ e:. || (box) ! boxes`,
g4:`v:§ s:she o:your_aunt e:? = Is/Are
v:§ s:they x:busy e:? = Are/Is
v:§ s:I x:right e:? = Am/Is
v:§ s:we p:in_the_park e:? = Are/Is
v:§ s:the_dog p:in_the_garden e:? = Is/Are
q:What v:§ s:your_name e:? = is/are
q:Where v:§ s:my_shoes e:? = are/is
---
v:Are s:they o:your_friends e:? > Is
v:Is s:your_mum p:at_home e:? > Are
q:Where v:is s:the_cat e:? > are
q:What_colour v:is s:your_bike e:? > are
q:How_old v:are s:your_cousins e:? > is
v:Am s:I x:wrong e:? > Is
q:Who v:are s:they e:? > is
---
v:§ s:your_brother p:in_his_room e:? || (be) ! Is
v:§ s:Tom_and_Emma x:ready e:? || (be) ! Are
q:Where v:§ s:my_book e:? || (be) ! is/’s
q:How_old v:§ s:you e:? || (be) ! are
v:§ s:your_shoes x:new e:? || (be) ! Are
q:Who v:§ s:your_friend e:? || (be) ! is/’s
v:§ s:we x:right e:? || (be) ! Are`,
g5:`s:This v:is o:§ &:pencil = a/an
s:I v:have o:§ &:uncle p:in_England = an/a
s:This v:is o:§ &:exercise_book = an/a
s:He v:is o:§ &:teacher = a/an
s:It v:is o:§ &:Indian_restaurant = an/a
s:We v:have o:§ &:talent_show = a/an
s:I v:have o:§ &:orange_cap = an/a
---
We have a teacher. || s:§ &:teacher v:is x:nice = The/A/An %the
s:This v:is o:§ &:easy_question = an/a/–
s:Emma v:has o:§ &:uniform = a/an/–
I have a book. || s:§ &:book v:is x:boring = The/A/An %the
s:It v:is o:§ &:interesting_film = an/a/–
This is my school. || s:§ &:school v:is x:new = The/A/An %the
s:This v:is o:§ &:English_book = an/a/–
---
s:This v:is o:§ &:animal e:. || (a / an) ! an
s:It v:is o:§ &:boring_film e:. || (a / an) ! a
s:I v:have o:§ &:easy_question e:. || (a / an) ! an
s:He v:is o:§ &:Art_teacher e:. || (a / an) ! an
s:We v:have o:§ &:new_teacher e:. || (a / an) ! a
This is a pen. || s:§ &:pen v:is x:red e:. || (A / An / The) ! The %the
I have a dog. || s:§ &:dog v:is x:black e:. || (A / An / The) ! The %the`,
g6:`v:§ o:your_name = Write/Writes
v:§ &:down, x:please = Sit/You sit
v:§ o:the_window e:! = Close/Closes
v:§ t:now e:! = Don’t sing/No sing
v:§ o:the_question = Read/Reads
v:§ o:to_me e:! = Listen/You listen
v:§ o:the_door e:! = Don’t open/Not open
---
v:Open o:your_book > Opens
n:Don’t v:talk p:in_the_classroom e:! > Not
v:Take &:out o:your_pencil > Takes
v:Put o:your_hands v:up > Puts
n:Don’t v:eat p:in_the_classroom e:! > Eats
v:Read o:the_question > You
v:Close o:your_exercise_book > Closes
---
v:§ o:the_window e:. || (open) ! Open
v:§ &:down, x:please e:. || (sit) ! Sit
v:§ o:the_answer p:here e:. || (write) ! Write
v:§ p:in_the_classroom e:! || (not sing) ! Don’t sing
v:§ o:the_book e:. || (not close) ! Don’t close
v:§ o:to_the_song e:. || (listen) ! Listen
v:§ p:at_the_board e:. || (look) ! Look`,
g7:`s:It v:§ x:easy = isn’t/aren’t
s:They v:§ p:in_the_classroom = aren’t/isn’t
s:I v:§ o:a_star = am not/isn’t
s:Tom v:§ p:at_school = isn’t/aren’t
s:You v:§ x:right = aren’t/isn’t
s:My_friends v:§ p:here = aren’t/isn’t
s:The_lesson v:§ x:boring = isn’t/aren’t
---
s:The_question v:is n:not x:difficult > don’t
s:We v:are n:not p:in_the_cafeteria > is
s:My_bag v:is n:not x:new > are
s:You v:are n:not o:my_teacher > am
s:I v:am n:not p:at_school > are
s:The_pencils v:are n:not x:red > is
s:English v:is n:not x:boring > don’t
---
s:She v:§ p:at_home e:. || (not be) ! isn’t/’s not
s:They v:§ x:ready e:. || (not be) ! aren’t/’re not
s:I v:§ p:in_the_kitchen e:. || (not be) ! am not/’m not
s:The_film v:§ x:interesting e:. || (not be) ! isn’t/’s not
s:My_pens v:§ x:blue e:. || (not be) ! aren’t
s:You v:§ x:wrong e:. || (not be) ! aren’t/’re not
s:Ben v:§ o:a_teacher e:. || (not be) ! isn’t/’s not`,
g8:`s:He v:§ p:in_Germany = lives/live
s:They v:§ o:computer_games = play/plays
s:My_mum v:§ o:tea = drinks/drink
s:I v:§ o:my_friends t:on_Saturdays = see/sees
s:Elephants v:§ o:grass = eat/eats %more
s:The_zookeeper v:§ o:the_animals = feeds/feed
s:You v:§ x:a_lot = read/reads
---
s:Emma v:§ o:her_bike t:on_Sundays = rides/ride/riding
s:My_dad v:§ o:breakfast t:at_seven_o’clock = has/haves/have #have
s:Ben v:§ o:his_room t:on_Saturdays = cleans/cleanes/clean #clean
s:Monkeys v:§ o:fruit = love/loves/loving %more
s:My_brother v:§ p:to_the_zoo = goes/gos/go #go
s:She v:§ o:animal_films = watches/watchs/watch #watch
s:My_friends v:§ o:volleyball = play/plays/playes %more
---
s:My_uncle v:§ p:in_Africa e:. || (live) ! lives
s:I v:§ t:at_seven_o’clock e:. || (get up) ! get up
s:Tom v:§ o:his_guinea_pig e:. || (feed) ! feeds
s:My_sister v:§ o:TV e:. || (watch) ! watches
s:Giraffes v:§ o:leaves e:. || (eat) ! eat %more
s:Emma v:§ p:to_bed t:early e:. || (go) ! goes
s:We v:§ o:netball e:. || (play) ! play`,
g9:`s:We n:§ v:go p:to_school t:on_Sundays = don’t/doesn’t
s:She n:§ v:watch o:TV = doesn’t/don’t
s:You n:§ v:work p:at_the_zoo = don’t/doesn’t
s:It n:§ v:eat o:meat = doesn’t/don’t
s:Snakes n:§ v:drink o:tea = don’t/doesn’t %more
s:My_dad n:§ v:get_up t:early = doesn’t/don’t
s:Tom_and_Ben n:§ v:like o:fish = don’t/doesn’t %more
---
s:I n:don’t v:like o:tea > doesn’t
s:He n:doesn’t v:clean o:his_room > cleans
s:They n:don’t v:live p:in_England > doesn’t
s:Emma n:doesn’t v:play o:netball > plays
s:Lions n:don’t v:eat o:fruit > doesn’t
s:My_sister n:doesn’t v:go p:to_bed t:early > goes
s:We n:don’t v:have o:a_dog > has
---
s:I v:§ o:snakes e:. || (not like) ! don’t like
s:My_aunt v:§ p:in_Germany e:. || (not live) ! doesn’t live
s:My_parents v:§ t:on_Saturdays e:. || (not work) ! don’t work
s:Ben v:§ o:TV t:in_the_morning e:. || (not watch) ! doesn’t watch
s:Penguins v:§ e:. || (not sing) ! don’t sing %more
s:My_cat v:§ o:tea e:. || (not drink) ! doesn’t drink
s:We v:§ o:breakfast p:at_school e:. || (not eat) ! don’t eat`,
g10:`h:§ s:you v:have o:a_pet e:? = Do/Does
h:§ s:he v:live p:in_England e:? = Does/Do
h:§ s:they v:work p:at_the_zoo e:? = Do/Does
h:§ s:your_mum v:drink o:tea e:? = Does/Do
q:When h:§ s:she v:get_up e:? = does/do
q:What h:§ s:pandas v:eat e:? = do/does %more
q:Where h:§ s:your_uncle v:work e:? = does/do
---
h:Do s:you v:play o:chess e:? > Does
h:Does s:she v:ride o:a_bike e:? > rides
q:Where h:does s:Tom v:play o:football e:? > plays
q:When h:do s:they v:have o:lunch e:? > does
h:Does s:your_cat v:sleep x:a_lot e:? > sleeps
q:What h:do s:you v:do t:on_Sundays e:? > does
h:Do s:your_parents v:like o:animals e:? > likes
---
h:§ s:your_sister v:play o:volleyball e:? ! Does %do
h:§ s:you v:see o:your_friends t:on_Saturdays e:? ! Do %do
h:§ s:your_dad v:work t:on_Sundays e:? ! Does %do
q:Where h:§ s:your_friends v:live e:? ! do %do
q:When h:does s:your_dad v:§ e:? || (get up) ! get up
h:Does s:Emma v:§ o:horses e:? || (like) ! like
q:What h:does s:the_zookeeper v:§ e:? || (do) ! do`,
g11:`This is Emma. || s:§ v:is o:my_cousin = She/Her
Tom has a bike. || s:§ &:bike v:is x:blue = His/He
I have a party. || s:§ &:party v:is t:on_Friday = My/I
My friends are here. || s:§ v:have o:a_present = They/Their
We have a cat. || s:§ &:cat v:is x:old = Our/We
Your costume is nice. || s:§ v:are o:a_witch = You/Your
Ben is at the party. || s:§ v:is o:a_pirate = He/His
---
s:Emma v:invites o:§ &:friends = her/she/he
s:My_parents v:like o:§ &:house = their/they/them
s:I v:need o:§ &:costume = my/I/me
This is my dog. || s:§ v:is x:cute = It/They/Her
s:We v:have o:a_party p:in &:§ &:garden = our/we/she
n:Don’t v:forget o:§ &:card e:! = your/you/he
Tom and I are in the kitchen. || s:§ v:make o:a_cake = We/They/Our
---
Emma has a new dress. || s:§ &:dress v:is x:red e:. ! Her %wess
My friends have a party. || s:§ &:party v:is x:cool e:. ! Their %wess
Ben is my cousin. || s:§ v:is x:eleven e:. ! He %wer
I have a cat. || s:§ &:cat v:is x:black e:. ! My %wess
We live here. || s:This v:is o:§ &:house e:. ! our %wess
You are a witch. || s:§ &:costume v:is x:scary e:. ! Your %wess
Tom and Emma are at home. || s:§ v:make o:a_pizza e:. ! They %wer`,
g12:`@ s:I v:like o:pizza / s:I o:pizza! v:like
@ s:We v:have o:a_party t:on_Saturday / s:We v:have t:on_Saturday! o:a_party
@ t:On_Monday s:I v:play o:tennis / t:On_Monday v:play! s:I o:tennis
@ s:Emma v:buys o:a_cake p:in_the_corner_shop / s:Emma v:buys p:in_the_corner_shop! o:a_cake
@ s:They v:watch o:a_film p:at_home t:on_Friday / s:They v:watch o:a_film t:on_Friday! p:at_home
@ t:In_December s:we v:celebrate o:Christmas / t:In_December v:celebrate! s:we o:Christmas
@ s:My_dad v:drinks o:tea t:in_the_morning / s:My_dad v:drinks t:in_the_morning! o:tea
---
s:Tom v:eats o:an_ice_cream p:in_the_garden > -
s:We v:play o:games p:at_the_party > -
s:I v:clean o:my_room t:on_Saturdays > -
s:My_sister v:makes o:pizza p:in_the_kitchen > -
s:They v:celebrate o:Halloween t:in_October > -
s:Ben v:feeds o:his_dog t:in_the_morning > -
s:Emma v:reads o:a_book p:in_her_room > -
---
s:We v:have o:a_barbecue p:in_the_park t:on_Sunday > -
s:My_brother v:plays o:computer_games p:in_his_room t:in_the_evening > -
s:I v:buy o:biscuits p:in_the_corner_shop t:on_Fridays > -
s:Tom v:eats o:a_sandwich p:at_school t:every_day > -
s:They v:watch o:films p:at_the_cinema t:at_the_weekend > -
s:Emma v:sees o:her_friends p:in_the_park t:after_school > -
s:My_parents v:drink o:tea p:in_the_garden t:in_July > -`,
g13:`t:Yesterday s:we v:§ p:to_the_zoo = went/go
s:Tom v:§ o:a_shark t:last_week = saw/sees
s:I v:§ o:a_postcard t:yesterday = sent/send
s:We v:§ o:frisbee t:yesterday = played/play
s:My_dad v:§ o:a_new_car t:last_week = bought/buys
s:They v:§ o:pizza t:yesterday = had/have
s:Emma v:§ p:to_the_station t:yesterday = walked/walks
---
s:I v:§ p:to_the_market t:yesterday = went/goed/go #go
s:Our_team v:§ t:last_Saturday = won/winned/win #win
s:Ben v:§ o:a_story t:yesterday = told/telled/tells #tell
s:I v:§ o:my_bag t:yesterday = forgot/forgetted/forget #forget
s:Emma v:§ o:a_card t:last_week = sent/sended/sends #send
s:We v:§ o:a_ship t:yesterday = saw/seed/see #see
s:They v:§ x:lost t:last_week = got/getted/get #get
---
s:They v:§ p:to_the_castle t:yesterday e:. || (go) ! went
s:We v:§ o:a_film t:last_week e:. || (see) ! saw
s:I v:§ o:chips t:yesterday e:. || (buy) ! bought
s:Tom v:§ o:football t:last_Saturday e:. || (play) ! played
s:Emma v:§ o:a_party t:last_week e:. || (have) ! had
s:Ben v:§ o:a_postcard t:yesterday e:. || (send) ! sent
s:We v:§ p:to_the_beach t:yesterday e:. || (walk) ! walked`,
g14:`h:§ s:they v:go p:by_bus t:yesterday e:? = Did/Do %past
h:Did s:he v:§ o:a_ship e:? = see/saw
h:Did s:you v:§ o:the_game e:? = win/won
q:What h:§ s:you v:do t:yesterday e:? = did/do %past
h:Did s:Emma v:§ p:to_the_museum e:? = go/went
h:§ s:she v:buy o:a_postcard t:last_week e:? = Did/Does %past
h:Did s:they v:§ o:pizza e:? = have/had
---
h:Did s:Tom v:see o:the_river e:? > saw
q:Where h:did s:you v:buy o:the_hat e:? > bought
h:Did s:they v:get &:lost e:? > got
q:When h:did s:she v:send o:the_postcard e:? > sent
h:Did s:you v:walk p:to_school t:yesterday e:? > walked
q:What h:did s:they v:play p:at_the_beach e:? > played
h:Did s:he v:forget o:his_bag e:? > forgot
---
h:Did s:Ben v:§ o:the_game e:? || (win) ! win
q:Where h:did s:they v:§ t:last_week e:? || (go) ! go
h:Did s:your_dad v:§ o:the_car e:? || (buy) ! buy
h:Did s:you v:§ o:the_sea e:? || (see) ! see
h:§ s:Tom v:play o:frisbee t:yesterday e:? ! Did %did
q:What h:did s:Emma v:§ e:? || (say) ! say
h:Did s:they v:§ p:to_the_hotel e:? || (walk) ! walk`,
g15:`I have a bike. || s:I h:§ v:ride p:to_school = can/can’t
It’s hot. || s:You h:§ v:wear o:a_coat = needn’t/must
I have no money. || s:I h:§ v:buy o:the_book = can’t/can
It’s windy and wet. || s:We h:§ v:have o:a_picnic = can’t/must
My room is dirty. || s:I h:§ v:clean o:it = must/can’t
I’m a good singer. || s:I h:§ v:sing = can/can’t
We are in the corner shop. || s:We h:§ v:buy o:milk p:here = can/can’t
---
The dog is hungry. || s:You h:§ v:feed o:it = must/needn’t/can’t
It’s a holiday. || s:We h:§ v:go p:to_school = needn’t/must
It’s dark. || s:I h:§ v:find o:my_shoes = can’t/can/needn’t
I have a torch. || s:You h:§ v:worry = needn’t/must/can
Tom is stuck in the mud. || s:We h:§ v:help o:him = must/needn’t/can’t
We have a test today. || s:I h:§ v:go p:to_school = must/needn’t/can’t
I can’t hear you. || s:You h:§ v:shout = must/needn’t/can’t
---
s:You h:§ v:wear o:a_helmet p:in_the_house e:. ! needn’t/need not/don’t need to/don’t have to %no
s:You h:§ v:stop p:here e:. ! must/have to %mu
s:We h:§ v:go p:by_bus e:. ! can %ca
s:I h:§ v:find o:my_cap e:. ! can’t/cannot/can not %cn
s:Emma h:§ v:do o:her_homework e:. ! must/has to %mu
s:We h:§ v:get_up t:early e:. ! needn’t/need not/don’t need to/don’t have to %no
s:Tom h:§ v:go p:to_the_party e:. ! can’t/cannot/can not %cn`,
g16:`s:She v:§ p:on_a_farm t:yesterday = was/were
s:We v:§ x:tired t:yesterday = were/was
s:My_parents v:§ p:in_Wales t:last_week = were/was
s:The_test v:§ x:easy = was/were
s:You v:§ x:great t:yesterday = were/was
s:The_chickens v:§ x:hungry = were/was
s:It v:§ x:cold t:yesterday = was/were
---
s:The_farmer v:§ x:friendly t:yesterday = was/were/is
s:My_friends v:§ p:at_the_beach t:last_week = were/was/are
q:Where v:§ s:Tom t:yesterday e:? = was/were/is
v:§ s:you p:at_home t:yesterday e:? = Were/Was/Are
s:I v:§ x:happy t:last_week = was/were/am
s:The_trousers v:§ x:dirty t:yesterday = were/was/are
s:It v:§ x:foggy t:yesterday = was/were/is
---
s:Emma v:§ x:scared t:yesterday e:. || (be) ! was
s:The_horses v:§ x:hungry t:yesterday e:. || (be) ! were
s:I v:§ p:at_school t:yesterday e:. || (be) ! was
s:They v:§ p:on_a_school_trip t:last_week e:. || (be) ! were
s:The_night_walk v:§ x:scary t:yesterday e:. || (be) ! was
v:§ s:you x:tired t:yesterday e:? || (be) ! Were
s:My_socks v:§ x:wet t:yesterday e:. || (be) ! were`,
g17:`s:We n:§ v:go p:to_the_farm t:yesterday = didn’t/don’t %past
s:She h:didn’t v:§ o:the_song = like/liked
s:They h:didn’t v:§ o:a_picnic = have/had
s:I h:didn’t v:§ o:the_doorbell = hear/heard
s:Ben n:§ v:feed o:the_dog t:yesterday = didn’t/doesn’t %past
s:He h:didn’t v:§ o:his_arm = break/broke
s:We h:didn’t v:§ o:the_farmer = meet/met
---
s:Tom n:didn’t v:wear o:a_helmet > wore
s:We n:didn’t v:meet o:Emma > met
s:I n:didn’t v:see o:the_tractor > saw
s:It n:didn’t v:rain t:last_week > rained
s:They n:didn’t v:go p:to_the_country > went
s:Emma n:didn’t v:eat o:the_apple > ate
s:He n:didn’t v:answer o:the_question > answered
---
s:We v:§ o:the_river t:yesterday e:. || (not see) ! didn’t see
s:Tom v:§ o:the_chickens t:yesterday e:. || (not feed) ! didn’t feed
s:I v:§ o:my_coat t:yesterday e:. || (not wear) ! didn’t wear
s:It v:§ t:last_week e:. || (not rain) ! didn’t rain
s:They v:§ o:the_farmer t:yesterday e:. || (not meet) ! didn’t meet
s:Emma v:§ o:breakfast t:yesterday e:. || (not have) ! didn’t have
s:Ben v:§ o:his_dad t:yesterday e:. || (not phone) ! didn’t phone`};
const dot=s=>/ e:[.?!]/.test(s)?s:s+' e:.';
function read(line,nr){let tip,cue,b,m;
 line=line.replace(/ %(\w+)$/,(_,k)=>{tip=TIP[k];cue=CUE[k];return''}).replace(/ #([a-z ]+)$/,(_,k)=>{b=k;return''});const more={...(tip&&{tip}),...(cue&&{cue}),...(b&&{b})};
 if(line[0]==='@'){const o=line.slice(2).split(' / ').map(dot);return nr%2?{full:1,o,i:0}:{full:1,o:o.reverse(),i:1}}
 if(m=/^(.*) = (.+)$/.exec(line)){const o=m[2].split('/'),i=nr%o.length,ok=o.shift();o.splice(i,0,ok);return{q:dot(m[1]),o,i,...more}}
 if(m=/^(.*) > (.+)$/.exec(line))return{w:dot(m[1]),...(m[2]!=='-'&&{d:m[2]})};
 m=/^(.*) ! (.+)$/.exec(line);const a=m[2].split('/');a.slice().forEach(x=>{if(/^(Do|do|does|did|is|are)n’t/.test(x)&&!/ (need|have) to/.test(x))a.push(x.replace('n’t',' not'))});return{q:dot(m[1]),a,...more}}
for(const u of GI.classes.find(c=>c.id==='5').units)for(const t of u.topics)N[t.id].split('\n---\n').forEach((block,k)=>t[['easy','mid','hard'][k]].push(...block.split('\n').map(read)));
}
