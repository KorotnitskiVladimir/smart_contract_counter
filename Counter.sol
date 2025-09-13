// SPDX-License-Identifier: MIT

pragma solidity >= 0.8.2 < 0.9.0;

contract Counter
{
    uint counter;

    function Count() public returns (uint)
    {
        ++counter;
        return counter;
    }

    function setCount(uint value) public
    {
        counter = value;
    }

    function getCount() public view returns (uint)
    {
        return counter;
    }

    function increment() public
    {
        ++counter;
    }

    function dicrement() public
    {
        --counter;
    }
}
