import React, { useContext } from 'react'
import Title from './Title'
import { ShopContext } from '../context/ShopContext'

const CartTotal = () => {
    const { currency, delivery_fee, getCartAmount } = useContext(ShopContext);
    const brandBlue = "#003366";

    return (
        <div className='w-full bg-[#FDFBF7] p-6 md:p-8 rounded-sm border border-gray-100 shadow-sm'>
            <div className='mb-6'>
                {/* Updated to use two props for the New Star Title style */}
                <Title text1={'CART'} text2={'TOTALS'} />
            </div>

            <div className='flex flex-col gap-4 text-sm'>
                {/* Subtotal */}
                <div className='flex justify-between items-center'>
                    <p className='text-gray-500 tracking-widest uppercase text-[11px] font-bold'>Subtotal</p>
                    <p className='font-medium' style={{ color: brandBlue }}>
                        {currency} {getCartAmount().toLocaleString()}.00
                    </p>
                </div>
                
                {/* Shipping */}
                <div className='flex justify-between items-center'>
                    <p className='text-gray-500 tracking-widest uppercase text-[11px] font-bold'>Shipping Fee</p>
                    <p className='font-medium' style={{ color: brandBlue }}>
                        {getCartAmount() === 0 ? `${currency} 0.00` : `${currency} ${delivery_fee}.00`}
                    </p>
                </div>

                {/* Stylish Divider */}
                <div className='h-[1px] w-full bg-gray-200 my-2'></div>

                {/* Grand Total */}
                <div className='flex justify-between items-center'>
                    <b className='tracking-[0.2em] uppercase text-xs' style={{ color: brandBlue }}>Total Amount</b>
                    <b className='text-xl' style={{ color: brandBlue }}>
                        {currency} {getCartAmount() === 0 ? 0 : (getCartAmount() + delivery_fee).toLocaleString()}.00
                    </b>
                </div>
            </div>

            {/* Smart UX Note */}
            {getCartAmount() > 0 && (
                <p className='text-[10px] text-gray-400 mt-6 italic text-center border-t border-gray-50 pt-4'>
                    Taxes and discounts are calculated at checkout.
                </p>
            )}
        </div>
    )
}

export default CartTotal