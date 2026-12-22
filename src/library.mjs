export const CATEGORIES=['Technology','Science','Business','Fiction','History','Design','General'];
export const MAX_LOANS=3;
export const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-")};
export function plusDays(date,days){const d=new Date(date+'T12:00:00Z');d.setUTCDate(d.getUTCDate()+days);return d.toISOString().slice(0,10)}
export const loanStatus=(l,date=today())=>l.returned?'Returned':l.due<date?'Overdue':'On loan';
export const activeLoans=s=>s.loans.filter(l=>!l.returned);
export const available=(s,id)=>s.books.find(b=>b.id===id)?.copies-activeLoans(s).filter(l=>l.bookId===id).length;
export const daysLate=(l,date=today())=>Math.max(0,Math.round((new Date(l.returned||date)-new Date(l.due))/86400000));
export const currentMembers=s=>s.members.filter(m=>!m.archived);
export const currentBooks=s=>s.books.filter(b=>!b.archived);
const id=()=>crypto.randomUUID();
const clean=v=>String(v??'').trim();
function requireText(v,field){const a=clean(v);if(!a||a.length>120)throw Error(field+' is required (up to 120 characters).');return a}
function dateValid(v){return /^\d{4}-\d{2}-\d{2}$/.test(v)&&!isNaN(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v}
export function saveBook(s,input,bookId){
 const title=requireText(input.title,'Title'),author=requireText(input.author,'Author'),category=requireText(input.category,'Category'),copies=Number(input.copies);
 if(!CATEGORIES.includes(category))throw Error('Choose a valid category.');
 if(!Number.isInteger(copies)||copies<1||copies>999)throw Error('Enter between 1 and 999 copies.');
 const prior=s.books.find(b=>b.id===bookId);if(bookId&&(!prior||prior.archived))throw Error('Book not found.');
 if(prior&&copies<activeLoans(s).filter(l=>l.bookId===bookId).length)throw Error('Copies cannot be fewer than the number currently borrowed.');
 const book={id:bookId||id(),title,author,category,copies,archived:false};
 return {...s,books:prior?s.books.map(b=>b.id===bookId?book:b):[book,...s.books]};
}
export function saveMember(s,input,memberId){
 const name=requireText(input.name,'Member name'),group=requireText(input.group,'Department / group');
 const code=requireText(input.code,'Member ID');
 if(s.members.some(m=>!m.archived&&m.id!==memberId&&m.code.toLowerCase()===code.toLowerCase()))throw Error('Member ID already exists.');
 const prior=s.members.find(m=>m.id===memberId);if(memberId&&(!prior||prior.archived))throw Error('Member not found.');
 const m={id:memberId||id(),name,group,code,archived:false};
 return {...s,members:prior?s.members.map(x=>x.id===memberId?m:x):[m,...s.members]};
}
export function issue(s,{bookId,memberId,due},date=today()){
 const book=s.books.find(b=>b.id===bookId&&!b.archived),member=s.members.find(m=>m.id===memberId&&!m.archived);
 if(!book||!member)throw Error('Choose an active book and member.');
 if(available(s,bookId)<1)throw Error('No copies are available.');
 const existing=activeLoans(s).filter(l=>l.memberId===memberId);
 if(existing.length>=MAX_LOANS)throw Error('This member has reached the three-book borrowing limit.');
 if(existing.some(l=>l.bookId===bookId))throw Error('This member already has this book.');
 if(!dateValid(due)||due<=date)throw Error('Due date must be after today.');
 return {...s,loans:[{id:id(),bookId,memberId,title:book.title,memberName:member.name,issued:date,due,returned:null},...s.loans]};
}
export function returnLoan(s,loanId,date=today()){
 const l=s.loans.find(x=>x.id===loanId);
 if(!l||l.returned)throw Error('This loan is already closed.');
 return {...s,loans:s.loans.map(x=>x.id===loanId?{...x,returned:date}:x)};
}
export function archive(s,kind,itemId){
 const key=kind==='book'?'books':'members',fk=kind==='book'?'bookId':'memberId';
 if(activeLoans(s).some(l=>l[fk]===itemId))throw Error('Return all active loans before archiving.');
 return {...s,[key]:s[key].map(x=>x.id===itemId?{...x,archived:true}:x)};
}
export function seed(date=today()){
 const raw=[
 ['Clean Code','Robert C. Martin','Technology',4],['The Design of Everyday Things','Don Norman','Design',3],['The Alchemist','Paulo Coelho','Fiction',5],['Thinking, Fast and Slow','Daniel Kahneman','Science',3],['Deep Work','Cal Newport','Business',4],['A Brief History of Time','Stephen Hawking','Science',2],['The Pragmatic Programmer','Andrew Hunt & David Thomas','Technology',3],['Atomic Habits','James Clear','Business',4],['Pride and Prejudice','Jane Austen','Fiction',2],['The Psychology of Money','Morgan Housel','Business',3],['Sapiens','Yuval Noah Harari','History',3],['Designing Data-Intensive Applications','Martin Kleppmann','Technology',3],['The Little Prince','Antoine de Saint-Exupéry','Fiction',2],['The World as I See It','Albert Einstein','General',2]];
 const books=raw.map(([title,author,category,copies],i)=>({id:'b'+(i+1),title,author,category,copies,archived:false}));
 const members=[['Aarav Mehta','Computer Science'],['Maya Sharma','Electronics'],['Ishaan Rao','Mechanical'],['Ananya Sen','Computer Science'],['Rohan Das','Civil'],['Diya Nair','Electronics']].map(([name,group],i)=>({id:'m'+(i+1),name,group,code:'MEM-'+String(i+1).padStart(3,'0'),archived:false}));
 const specs=[['b1','m1',-8,6,null],['b2','m2',-14,-2,null],['b3','m3',-5,9,null],['b6','m4',-12,2,null],['b8','m5',-20,-6,null],['b12','m6',-2,12,null],['b4','m1',-22,-8,-10],['b7','m3',-28,-14,-15]];
 const loans=specs.map(([bookId,memberId,i,d,r],n)=>({id:'l'+(n+1),bookId,memberId,title:books.find(x=>x.id===bookId).title,memberName:members.find(x=>x.id===memberId).name,issued:plusDays(date,i),due:plusDays(date,d),returned:r===null?null:plusDays(date,r)}));
 return {books,members,loans};
}
export function stats(s,date=today()){
 const books=currentBooks(s),loans=activeLoans(s),copies=books.reduce((n,b)=>n+b.copies,0);
 return {titles:books.length,copies,available:copies-loans.length,active:loans.length,overdue:loans.filter(l=>l.due<date).length,members:currentMembers(s).length,returned:s.loans.filter(l=>l.returned).length};
}
