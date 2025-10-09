"use client";
import React, { useState } from 'react'
import {      // from shadcn dialog components
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import EmojiPicker from 'emoji-picker-react'
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Budgets } from '@/utils/schema';
import { useUser } from '@clerk/nextjs';
import { db } from '@/utils/dbConfig';
import { toast } from 'sonner';

function CreateBudget({refreshData}) {

    const [emojiIcon, setEmojiIcon] =useState('😊');
    const [openEmojiPicker, setOpenEmojiPicker] = useState(false);

    const [name,setName] = useState("");
    const [amount,setAmount] = useState("");

    const{user}=useUser();

    /* Used to create new budget  */
        const onCreateBudget = async () => {
    try {
        const result = await db.insert(Budgets).values({
        name,
        amount: Number(amount), // ✅ ensure number
        createdBy: user?.primaryEmailAddress?.emailAddress,
        icon: emojiIcon,
        }).returning({ id: Budgets.id }); // ✅ correct alias

        if (result.length > 0) {
            refreshData(); // Refresh data after insertion
            toast.success("New Budget Created successfully!");
        }
    } catch (error) {
        console.error("DB Insert Error:", error);
        toast.error("Failed to create budget. Try again.");
    }
    };

  return (
    <div>
        {/* Dialog componet of shadcn is used */}

        <Dialog>  
            <DialogTrigger asChild>
                <div
                className='bg-slate-100 p-10 rounded-md items-center flex flex-col border-2 border-dashed cursor-pointer hover:shadow-md'>
                    <h2 
                    className='text-3xl'>+</h2>
                    <h2>Create New Budget</h2>
                </div>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create New Budget</DialogTitle>
                    <DialogDescription>

                        <div className='mt-5'>
                            <Button variant="outline"
                            className="text-lg"
                            onClick={()=>setOpenEmojiPicker(!openEmojiPicker)}
                            >
                                {emojiIcon}
                                </Button>
                              {openEmojiPicker && (
                                <div className="absolute z-20">
                                <EmojiPicker
                                    onEmojiClick={(e) => {
                                    setEmojiIcon(e.emoji);
                                    setOpenEmojiPicker(false);
                                    }}
                                />
                                </div>
                                )}
                            <div className='mt-2'>
                                <h2 className='text-black font-md my-1 '>Budget Name</h2>
                                <Input placeholder="e.g Shopping" 
                                onChange={(e) => setName(e.target.value)}
                                />
                            </div>
                            <div className='mt-2'>
                                <h2 className='text-black font-md my-1 '>Budget Amount</h2>
                                <Input 
                                type="number"
                                placeholder="e.g 10000" 
                                onChange={(e) => setAmount(e.target.value)}
                                />
                            </div>

                            
                        </div>
                    </DialogDescription>
                </DialogHeader>
                    <DialogFooter className="sm:justify-start">
                        <DialogClose asChild>
                            <Button disabled={!(name && amount)}
                                    onClick={()=>onCreateBudget()} 
                                className="mt-5 w-full cursor-pointer">
                                    Create Budget
                            </Button>
                        </DialogClose>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        
    </div>
  )
}

export default CreateBudget