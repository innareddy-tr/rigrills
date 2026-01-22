"use client";
import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Trash2, Plus, GripVertical, Settings } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

const ComparisonTableForm = ({ value, onChange }) => {
    // value structure: { 
    //   columns: [ { label: "Feature", isKey: true, highlight: false, type: "normal" } ], 
    //   rows: [ ["F1", "Yes", "No"] ] 
    // }
    const [columns, setColumns] = useState([]);
    const [rows, setRows] = useState([]);

    useEffect(() => {
        if (value) {
            // Normalize columns to objects if they are strings
            const rawCols = value.columns || [];
            const normalizedCols = rawCols.map((col, i) => {
                if (typeof col === 'string') {
                    return {
                        label: col,
                        isKey: i === 0, // default first column as key if legacy
                        highlight: i === 0,
                        type: 'normal'
                    };
                }
                return col;
            });
            setColumns(normalizedCols);
            setRows(value.rows || []);
        }
    }, [value]);

    const updateParent = (newCols, newRows) => {
        onChange({ columns: newCols, rows: newRows });
    };

    const addColumn = () => {
        const newCols = [...columns, { label: "", isKey: false, highlight: false, type: "normal" }];
        const newRows = rows.map(row => [...row, ""]);
        setColumns(newCols);
        setRows(newRows);
        updateParent(newCols, newRows);
    };

    const removeColumn = (index) => {
        const newCols = columns.filter((_, i) => i !== index);
        const newRows = rows.map(row => row.filter((_, i) => i !== index));
        setColumns(newCols);
        setRows(newRows);
        updateParent(newCols, newRows);
    };

    const updateColumnLabel = (index, label) => {
        const newCols = [...columns];
        newCols[index] = { ...newCols[index], label };
        setColumns(newCols);
        updateParent(newCols, rows);
    };

    const updateColumnMeta = (index, field, val) => {
        const newCols = [...columns];
        newCols[index] = { ...newCols[index], [field]: val };
        setColumns(newCols);
        updateParent(newCols, rows);
    };

    const addRow = () => {
        const newRow = new Array(columns.length).fill("");
        const newRows = [...rows, newRow];
        setRows(newRows);
        updateParent(columns, newRows);
    };

    const removeRow = (index) => {
        const newRows = rows.filter((_, i) => i !== index);
        setRows(newRows);
        updateParent(columns, newRows);
    };

    const updateCell = (rowIndex, colIndex, val) => {
        const newRows = [...rows];
        newRows[rowIndex] = [...newRows[rowIndex]];
        newRows[rowIndex][colIndex] = val;
        setRows(newRows);
        updateParent(columns, newRows);
    };

    return (
        <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg border">
                <h3 className="font-semibold mb-2">1. Table Columns</h3>
                <p className="text-sm text-gray-500 mb-4">
                    Define columns and their settings (Key, Highlight, Type).
                </p>
                <div className="flex flex-wrap gap-2 mb-2 items-start">
                    {columns.map((col, i) => (
                        <div key={i} className="flex items-center gap-1 bg-white border p-1 rounded shadow-sm">
                            <Input
                                value={col.label}
                                onChange={(e) => updateColumnLabel(i, e.target.value)}
                                placeholder={`Col ${i + 1}`}
                                className={`h-8 w-32 md:w-40 text-sm ${col.isKey ? 'font-bold border-teal-500' : ''}`}
                            />

                            {/* Settings Popover */}
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-gray-700">
                                        <Settings className="h-4 w-4" />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-64 p-4">
                                    <div className="space-y-4">
                                        <h4 className="font-medium text-sm border-b pb-2">Column Settings</h4>

                                        {/* Toggles */}
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-2">
                                                <Checkbox
                                                    id={`key-${i}`}
                                                    checked={col.isKey}
                                                    onCheckedChange={(c) => updateColumnMeta(i, 'isKey', c)}
                                                />
                                                <Label htmlFor={`key-${i}`}>Is Key Column?</Label>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Checkbox
                                                    id={`highlight-${i}`}
                                                    checked={col.highlight}
                                                    onCheckedChange={(c) => updateColumnMeta(i, 'highlight', c)}
                                                />
                                                <Label htmlFor={`highlight-${i}`}>Highlight (Bold)</Label>
                                            </div>
                                        </div>

                                        {/* Width Control */}
                                        <div className="space-y-2">
                                            <Label htmlFor={`width-${i}`}>Column Width (1-12)</Label>
                                            <Input
                                                id={`width-${i}`}
                                                type="number"
                                                min="1"
                                                max="12"
                                                value={col.width || ""}
                                                onChange={(e) => updateColumnMeta(i, 'width', parseInt(e.target.value) || "")}
                                                placeholder="Auto"
                                                className="h-8"
                                            />
                                        </div>

                                        {/* Type Selector */}
                                        <div className="space-y-2">
                                            <Label className="text-xs text-gray-500 uppercase">Column Type</Label>
                                            <RadioGroup
                                                value={col.type || 'normal'}
                                                onValueChange={(v) => updateColumnMeta(i, 'type', v)}
                                            >
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="normal" id={`norm-${i}`} />
                                                    <Label htmlFor={`norm-${i}`}>Normal</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="positive" id={`pos-${i}`} />
                                                    <Label htmlFor={`pos-${i}`} className="text-green-600 font-medium">Positive</Label>
                                                </div>
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value="negative" id={`neg-${i}`} />
                                                    <Label htmlFor={`neg-${i}`} className="text-red-600 font-medium">Negative</Label>
                                                </div>
                                            </RadioGroup>
                                        </div>
                                    </div>
                                </PopoverContent>
                            </Popover>

                            <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-red-500 hover:text-red-700"
                                onClick={() => removeColumn(i)}
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    ))}
                    <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={addColumn}
                        className="h-[42px]"
                    >
                        <Plus className="h-4 w-4 mr-1" /> Add
                    </Button>
                </div>
            </div>

            <div className="overflow-x-auto border rounded-lg">
                <h3 className="font-semibold p-4 border-b bg-gray-50">2. Data Entry</h3>
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                        <tr>
                            {columns.map((col, i) => (
                                <th key={i} className={`px-4 py-3 min-w-[150px] ${col.isKey ? 'bg-teal-50 text-teal-700 font-bold' : ''}`}>
                                    <div className="flex flex-col gap-0.5">
                                        <span>{col.label || `Col ${i + 1}`}</span>
                                        <div className="flex gap-1">
                                            {col.isKey && <span className="text-[10px] px-1 bg-teal-200 rounded">Key</span>}
                                            {col.type === 'positive' && <span className="text-[10px] px-1 bg-green-200 rounded">Pos</span>}
                                            {col.type === 'negative' && <span className="text-[10px] px-1 bg-red-200 rounded">Neg</span>}
                                        </div>
                                    </div>
                                </th>
                            ))}
                            <th className="px-4 py-3 w-10"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.map((row, rowIndex) => (
                            <tr key={rowIndex} className="bg-white border-b hover:bg-gray-50">
                                {row.map((cell, colIndex) => {
                                    const col = columns[colIndex] || {};
                                    return (
                                        <td key={colIndex} className="px-2 py-2">
                                            <Input
                                                value={cell}
                                                onChange={(e) => updateCell(rowIndex, colIndex, e.target.value)}
                                                className={`h-8 ${col.highlight ? 'font-bold' : ''}`}
                                            />
                                        </td>
                                    );
                                })}
                                <td className="px-2 py-2 text-center">
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="h-8 w-8 text-red-500"
                                        onClick={() => removeRow(rowIndex)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="p-2 border-t bg-gray-50">
                    <Button type="button" variant="outline" size="sm" onClick={addRow}>
                        <Plus className="h-4 w-4 mr-1" /> Add Row
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ComparisonTableForm;
