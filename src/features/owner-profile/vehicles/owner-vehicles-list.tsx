"use client"

import React, { useEffect, useState } from "react"
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type ColumnDef,
  type SortingState,
  type ColumnFiltersState,
  type VisibilityState,
  flexRender,
} from "@tanstack/react-table"

import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent } from "@/components/ui/dropdown-menu"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowUpDown, ChevronDown, Pencil, Trash2, Plus, Loader2 } from "lucide-react"
import { toast } from "react-hot-toast"


import type { VehicleDto } from "@/types/VehicleDto"
import { getAllVehicles, createVehicle, updateVehicle, deleteVehicle, deleteMultipleVehicles } from "@/services/vehicleService"
import { useNavigate } from "react-router-dom"
import { useMediaQuery } from "@/components/hooks/use-media-query"

const initialForm: Partial<VehicleDto> = {
  brand: "",
  model: "",
  type: "",
  passengers: 2,
  availability: false,
  owner: null,
}

export default function OwnerVehiclesList() {
  const [vehicles, setVehicles] = useState<VehicleDto[]>([])
  const [form, setForm] = useState<Partial<VehicleDto>>(initialForm)
  const [editId, setEditId] = useState<number | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(true)

  const isMobile = useMediaQuery("(max-width: 1080px)")
  const navigate = useNavigate()

  function navigateToVehicle(id: number | null): void {
    if (!id) return
    navigate(`/owner/vehicles/${id}`)
  }

  const fetchVehicles = async () => {
    setIsFetching(true)
    try {
      const data = await getAllVehicles()
      setVehicles(data)
    } catch (err) {
      toast.error("Error fetching vehicles")
      console.error(err)
    } finally {
      setIsFetching(false)
    }
  }

  useEffect(() => {
    fetchVehicles()
  }, [])

  useEffect(() => {
    if (isMobile) {
      setColumnVisibility({
        brand: true,
        model: true,
        actions: true,
        select: true,
        type: false,
        passengers: false,
        reservations: false,
        availability: false,
        owner: false
      })
    } else {
      setColumnVisibility({})
    }
  }, [isMobile])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : type === "number" ? Number(value) : value,
    }))
  }

  const handleAvailabilityChange = (checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      availability: checked,
    }))
  }

  const openEditDialog = (vehicle: VehicleDto) => {
    setForm(vehicle)
    setEditId(vehicle.id)
    setIsDialogOpen(true)
  }

  const openDeleteDialog = (id: number | null) => {
    setDeleteId(id)
    setIsDeleteDialogOpen(true)
  }

  const closeDialogs = () => {
    setIsDialogOpen(false)
    setIsDeleteDialogOpen(false)
    setForm(initialForm)
    setEditId(null)
    setDeleteId(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      if (editId) {
        await updateVehicle({ ...form, id: editId } as VehicleDto)
        toast.success("Vehicle updated successfully")
      } else {
        await createVehicle(form as VehicleDto)
        toast.success("Vehicle created successfully")
      }
      closeDialogs()
      await fetchVehicles()
    } catch (err) {
      toast.error("Error saving vehicle")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async () => {
    if (deleteId === null) return
    setIsLoading(true)
    try {
      await deleteVehicle(deleteId)
      toast.success("Vehicle deleted successfully")
      closeDialogs()
      await fetchVehicles()
    } catch (err) {
      toast.error("Error deleting vehicle")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteMultiple = async () => {
    const selectedIds = table.getSelectedRowModel().rows.map(row => row.original.id)
    if (selectedIds.length === 0) return
    
    setIsLoading(true)
    try {
      await deleteMultipleVehicles(selectedIds)
      toast.success(`${selectedIds.length} vehicles deleted successfully`)
      setRowSelection({})
      closeDialogs()
      await fetchVehicles()
    } catch (err) {
      toast.error("Error deleting vehicles")
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  // Table columns
  const columns: ColumnDef<VehicleDto>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected()}
          onCheckedChange={(val) => table.toggleAllPageRowsSelected(!!val)}
          aria-label="Select all"
        />
      ),

      cell: ({ row }) => (
        <div onClick={(e) => e.stopPropagation()}>
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(val) => row.toggleSelected(!!val)}
            aria-label="Select row"
          />
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "brand",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Brand
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="pl-4">
          {row.getValue("brand") || "-"}
        </div>
      ),
    },
    {
      accessorKey: "model",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Model
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="pl-4">
          {row.getValue("model") || "-"}
        </div>
      ),
    },
    {
      accessorKey: "type",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Type
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="pl-4">
          {row.getValue("type") || "-"} 
        </div>)
    },
    {
      accessorKey: "passengers",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Passengers
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
      <div className="pl-4">
          {row.getValue("passengers") || 0}
      </div>),
    },
    {
      accessorKey: "reservations",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Reservations
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="pl-4">
          {row.original.reservations?.length || 0}
        </div>
      ),
    },
    {
      accessorKey: "availability",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Available
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="pl-4">
          {row.getValue("availability") ? "Yes" : "No"}
        </div>
      ),
    },
    {
      accessorKey: "owner",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Owner
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => 
        row.original.owner 
          ? `${row.original.owner.firstName} ${row.original.owner.lastName}` 
          : "-",
    },
    {
      id: "actions",
      accessorKey: "actions",
      enableHiding: false,
      cell: ({ row }) => {
    const vehicle = row.original;

    return (
      <div className="flex items-center gap-2">
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            openEditDialog(vehicle);
          }}
          className="h-8 w-8 p-0"
        >
          <Pencil className="mr-2 h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={(e) => {
            e.stopPropagation();
            openDeleteDialog(vehicle.id);
          }}
          className="h-8 w-8 p-0"
        >
          <Trash2 className="h-4 w-4 text-red-600" />
        </Button>
      </div>
    );
      },
    },
  ]

  // Table state
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({})
  const [rowSelection, setRowSelection] = useState({})

  const table = useReactTable({
    data: vehicles,
    columns,
    state: {
      sorting,
      columnFilters,
      columnVisibility,
      rowSelection,
    },
    enableRowSelection: true,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  })

  return (
    <div className="w-full h-full">
      {/* Sticky header with title and buttons */}
      <div className="sticky top-16 mx-2 p-4 z-10">
        <div className="flex flex-col md:flex-row justify-start items-start md:justify-between">
          {/* Left: Title */}
          <div className="text-3xl text-red-600 font-bold">Vehicles</div>

          {/* Right: Filter + Column toggle + Buttons */}
          <div className="flex flex-col md:flex-row justify-start items-start md:justify-end md:items-end gap-2">
            <Input
              placeholder="Filter brand..."
              value={(table.getColumn("brand")?.getFilterValue() as string) ?? ""}
              onChange={(event) =>
                table.getColumn("brand")?.setFilterValue(event.target.value)
              }
              className="max-w-sm border shadow-none border-gray-300"
            />

            {table.getSelectedRowModel().rows.length > 0 && (
              <Button 
                variant="destructive" 
                onClick={() => openDeleteDialog(null)}
                className="flex items-center gap-2 shadow-none border-0"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Trash2 className="w-5 h-5" /> Delete
                  </>
                )}
              </Button>
            )}
          
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button className="shadow-none bg-white border border-gray-300 hover:bg-gray-100">
                  Columns <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white cursor-pointer p-2 space-y-2" align="end">
                {table
                  .getAllColumns()
                  .filter((col) => col.getCanHide())
                  .map((col) => (
                    <div key={col.id} className="flex items-center gap-2 px-2">
                      <Checkbox
                        id={col.id}
                        checked={col.getIsVisible()}
                        onCheckedChange={(val) => col.toggleVisibility(!!val)}
                      />
                      <label htmlFor={col.id} className="text-sm">
                        {col.id}
                      </label>
                    </div>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>
             
            <Button 
              onClick={() => navigate('/owner/vehicles/create')}
              className="flex items-center bg-red-600 text-white hover:text-red-600 hover:bg-white gap-2"
              disabled={isLoading}
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Plus className="w-5 h-5" /> Add Vehicle
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
                
      <div className="px-6 pb-6 pt-0">
        {/* Loading spinner */}
        {isFetching && (
          <div className="flex justify-center items-center h-64">
            <Loader2 className="h-12 w-12 animate-spin text-red-600" />
          </div>
        )}

        {/* Data table */}
        {!isFetching && (
          <div className="rounded-md">
            <Table className="bg-white">
              <TableHeader>
                {table.getHeaderGroups().map((headerGroup) => (
                  <TableRow className="border border-gray-300" key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <TableHead key={header.id}>
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.length ? (
                  table.getRowModel().rows.map((row) => (
                    <TableRow 
                      onClick={() => navigateToVehicle(row.original.id)}
                      className="border border-gray-300 hover:cursor-pointer hover:bg-[#F5F5F5]" 
                      key={row.id} 
                      data-state={row.getIsSelected() && "selected"}>
                      {row.getVisibleCells().map((cell) => (
                        <TableCell>
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={columns.length} className="text-center h-24">
                      No vehicles found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        )}

        {/* Pagination */}
        {!isFetching && (
          <div className="flex items-center justify-end space-x-2 py-4">
            <div className="text-sm text-muted-foreground flex-1">
              {table.getFilteredSelectedRowModel().rows.length} of{" "}
              {table.getFilteredRowModel().rows.length} row(s) selected.
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => table.previousPage()} 
              disabled={!table.getCanPreviousPage() || isFetching}
            >
              Previous
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => table.nextPage()} 
              disabled={!table.getCanNextPage() || isFetching}
            >
              Next
            </Button>
          </div>
        )}

        {/* Add/Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="bg-white">
            <DialogHeader>
              <DialogTitle>{editId ? "Edit Vehicle" : "Add Vehicle"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Input
                  name="brand"
                  placeholder="Brand"
                  value={form.brand || ""}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <Input
                  name="model"
                  placeholder="Model"
                  value={form.model || ""}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <Input
                  name="type"
                  placeholder="Type"
                  value={form.type || ""}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <Input
                  name="passengers"
                  type="number"
                  placeholder="Passengers"
                  value={form.passengers || 0}
                  onChange={handleInputChange}
                  required
                  min="1"
                />
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="availability"
                  checked={form.availability || false}
                  onCheckedChange={handleAvailabilityChange}
                />
                <label htmlFor="availability">Available</label>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={closeDialogs} disabled={isLoading}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? (
                    <Loader2 className="animate-spin w-5 h-5 mr-2" />
                  ) : editId ? (
                    "Update"
                  ) : (
                    "Add"
                  )}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Delete Dialog */}
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent className="bg-white">
            <DialogHeader>
              <DialogTitle>Confirm Delete</DialogTitle>
            </DialogHeader>
            {deleteId == null ? 
              <p className="mb-4">Are you sure you want to delete {table.getSelectedRowModel().rows.length} vehicles?</p> 
              : 
              <p className="mb-4">Are you sure you want to delete this vehicle?</p>
            }
            <DialogFooter>
              <Button variant="outline" onClick={closeDialogs}>
                Cancel
              </Button>
              {deleteId == null ? 
                <Button variant="destructive" onClick={handleDeleteMultiple} disabled={isLoading}>
                  {isLoading ? <Loader2 className="animate-spin w-5 h-5 mr-2" /> : "Delete"}
                </Button>
                : 
                <Button variant="destructive" onClick={handleDelete} disabled={isLoading}>
                  {isLoading ? <Loader2 className="animate-spin w-5 h-5 mr-2" /> : "Delete"}
                </Button>
              }
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}